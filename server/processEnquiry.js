/**
 * Framework-independent Enquiry Processing Core
 */
import { validateEnquiryPayload } from './enquiryValidation.js';
import { saveEnquiryRecord } from './enquiryStorage.js';
import { checkRateLimit } from './enquiryRateLimit.js';

export async function processEnquiry(rawBody, clientIp = '127.0.0.1') {
  try {
    if (!rawBody || typeof rawBody !== 'object') {
      return {
        statusCode: 400,
        payload: {
          success: false,
          message: 'Invalid request body format',
        },
      };
    }

    // Validate payload fields
    const validation = validateEnquiryPayload(rawBody);

    if (!validation.isValid) {
      return {
        statusCode: 422,
        payload: {
          success: false,
          message: 'Please correct the highlighted fields.',
          errors: validation.errors,
        },
      };
    }

    const sanitized = validation.sanitized;

    // Check rate limit / duplicate submission
    const rateCheck = checkRateLimit(clientIp, sanitized.email);
    if (rateCheck.isRateLimited) {
      return {
        statusCode: 429,
        payload: {
          success: false,
          message: `Too many submissions. Please wait ${rateCheck.retryAfterSeconds} seconds before trying again.`,
        },
      };
    }

    // Generate server-side controlled record
    const enquiryId = `enq_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const createdAt = new Date().toISOString();

    const record = {
      id: enquiryId,
      fullName: sanitized.fullName,
      phone: sanitized.phone,
      email: sanitized.email,
      companyName: sanitized.companyName,
      serviceRequired: sanitized.serviceRequired,
      projectDetails: sanitized.projectDetails,
      createdAt,
      status: 'new',
    };

    await saveEnquiryRecord(record);

    return {
      statusCode: 201,
      payload: {
        success: true,
        message: 'Enquiry submitted successfully',
        id: enquiryId,
      },
    };
  } catch (err) {
    console.error('Error processing enquiry submission:', err);
    return {
      statusCode: 500,
      payload: {
        success: false,
        message: 'An unexpected server error occurred while processing your request.',
      },
    };
  }
}
