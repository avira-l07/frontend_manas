/**
 * Express Thin Adapter for processEnquiry
 */
import { processEnquiry } from './processEnquiry.js';

export async function enquiryExpressHandler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed. Only POST requests are supported.',
    });
  }

  const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1';
  const result = await processEnquiry(req.body, clientIp);

  return res.status(result.statusCode).json(result.payload);
}
