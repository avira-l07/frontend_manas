import assert from 'assert';
import { processEnquiry } from '../server/processEnquiry.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORAGE_FILE = path.resolve(__dirname, '../data/enquiries.json');

async function runTests() {
  console.log('--- Running API Smoke Test Suite ---');
  let passed = 0;
  let failed = 0;

  async function testCase(name, fn) {
    try {
      await fn();
      console.log(`[PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`[FAIL] ${name}:`, err.message);
      failed++;
    }
  }

  // Test 1: 400 Bad Request for null / invalid payload
  await testCase('400 Bad Request on null payload', async () => {
    const res = await processEnquiry(null, '127.0.0.1');
    assert.strictEqual(res.statusCode, 400);
    assert.strictEqual(res.payload.success, false);
  });

  // Test 2: 422 Unprocessable Entity on empty object
  await testCase('422 Unprocessable Entity on missing fields', async () => {
    const res = await processEnquiry({}, '127.0.0.1');
    assert.strictEqual(res.statusCode, 422);
    assert.strictEqual(res.payload.success, false);
    assert.ok(res.payload.errors.fullName);
    assert.ok(res.payload.errors.email);
    assert.ok(res.payload.errors.phone);
  });

  // Test 3: 422 Unprocessable Entity on invalid email
  await testCase('422 Unprocessable Entity on invalid email format', async () => {
    const res = await processEnquiry(
      {
        fullName: 'Test User',
        phone: '+91 98272 06185',
        email: 'invalid-email-format',
        serviceRequired: 'Van Advertising',
        projectDetails: 'This is a valid campaign description requirement.',
      },
      '127.0.0.2'
    );
    assert.strictEqual(res.statusCode, 422);
    assert.strictEqual(res.payload.errors.email, 'Please provide a valid email address');
  });

  // Test 4: 422 Unprocessable Entity on invalid service selection
  await testCase('422 Unprocessable Entity on invalid service option', async () => {
    const res = await processEnquiry(
      {
        fullName: 'Test User',
        phone: '+91 98272 06185',
        email: 'test@example.com',
        serviceRequired: 'Unapproved Fake Service',
        projectDetails: 'This is a valid campaign description requirement.',
      },
      '127.0.0.3'
    );
    assert.strictEqual(res.statusCode, 422);
    assert.strictEqual(res.payload.errors.serviceRequired, 'Selected service is invalid');
  });

  // Test 5: 422 Unprocessable Entity on too short project details
  await testCase('422 Unprocessable Entity on short project details', async () => {
    const res = await processEnquiry(
      {
        fullName: 'Test User',
        phone: '+91 98272 06185',
        email: 'test@example.com',
        serviceRequired: 'Van Advertising',
        projectDetails: 'Short',
      },
      '127.0.0.4'
    );
    assert.strictEqual(res.statusCode, 422);
    assert.ok(res.payload.errors.projectDetails);
  });

  // Test 6: 201 Created on valid submission
  let testId = '';
  await testCase('201 Created on valid enquiry submission', async () => {
    const res = await processEnquiry(
      {
        fullName: 'Audit Test User',
        phone: '+91 98272 06185',
        email: 'test.audit@example.com',
        companyName: 'Test Company',
        serviceRequired: 'Flex & Vinyl Printing',
        projectDetails: 'Looking for flex printing for store launch in Dewas Naka.',
      },
      '127.0.0.5'
    );
    assert.strictEqual(res.statusCode, 201);
    assert.strictEqual(res.payload.success, true);
    assert.ok(res.payload.id);
    testId = res.payload.id;
  });

  // Test 7: 429 Too Many Requests on immediate duplicate submission
  await testCase('429 Too Many Requests on rapid duplicate submission', async () => {
    const res = await processEnquiry(
      {
        fullName: 'Audit Test User',
        phone: '+91 98272 06185',
        email: 'test.audit@example.com',
        serviceRequired: 'Flex & Vinyl Printing',
        projectDetails: 'Looking for flex printing for store launch in Dewas Naka.',
      },
      '127.0.0.5'
    );
    assert.strictEqual(res.statusCode, 429);
    assert.strictEqual(res.payload.success, false);
  });

  // Test 8: Verify persistent record saved in enquiries.json
  await testCase('Verify persistent record written to data/enquiries.json', async () => {
    assert.ok(fs.existsSync(STORAGE_FILE), 'Storage file must exist');
    const content = fs.readFileSync(STORAGE_FILE, 'utf-8');
    const records = JSON.parse(content);
    assert.ok(Array.isArray(records));
    const saved = records.find((r) => r.id === testId);
    assert.ok(saved, 'Saved record must be present in storage file');
    assert.strictEqual(saved.fullName, 'Audit Test User');
    assert.strictEqual(saved.email, 'test.audit@example.com');
  });

  console.log(`\n--- Test Summary: ${passed} Passed, ${failed} Failed ---`);
  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
