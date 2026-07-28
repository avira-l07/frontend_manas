/**
 * Server-side Enquiry File Storage Logic
 * Implements process-level queuing, temporary file writing, and atomic renaming.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '../data');
const STORAGE_FILE = path.join(DATA_DIR, 'enquiries.json');
const TEMP_FILE = path.join(DATA_DIR, 'enquiries.json.tmp');

// Process-level queue to prevent concurrent filesystem write collisions
let writeQueue = Promise.resolve();

function ensureDataDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_FILE)) {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

export function saveEnquiryRecord(record) {
  writeQueue = writeQueue.then(async () => {
    ensureDataDirectory();

    let enquiries = [];
    try {
      const fileContent = fs.readFileSync(STORAGE_FILE, 'utf-8');
      const parsed = JSON.parse(fileContent);
      if (Array.isArray(parsed)) {
        enquiries = parsed;
      } else {
        console.error('Storage file corrupted (not an array). Re-initializing.');
        enquiries = [];
      }
    } catch (err) {
      console.warn('Could not read enquiries storage file. Creating fresh list.', err.message);
      enquiries = [];
    }

    enquiries.push(record);

    const jsonString = JSON.stringify(enquiries, null, 2);

    // Atomic write pattern: Write to temp file first, then synchronously rename
    fs.writeFileSync(TEMP_FILE, jsonString, 'utf-8');
    fs.renameSync(TEMP_FILE, STORAGE_FILE);

    return record;
  });

  return writeQueue;
}
