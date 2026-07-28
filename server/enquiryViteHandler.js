/**
 * Vite Connect Middleware Thin Adapter for processEnquiry
 */
import { processEnquiry } from './processEnquiry.js';

export function enquiryViteHandler(req, res, next) {
  if (req.url !== '/api/enquiry') {
    return next();
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Allow', 'POST');
    return res.end(
      JSON.stringify({
        success: false,
        message: 'Method Not Allowed. Only POST requests are supported.',
      })
    );
  }

  let bodyData = '';
  const MAX_SIZE = 100 * 1024; // 100 KB payload limit

  req.on('data', (chunk) => {
    bodyData += chunk.toString();
    if (bodyData.length > MAX_SIZE) {
      res.statusCode = 413;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({
          success: false,
          message: 'Payload Too Large',
        })
      );
      req.destroy();
    }
  });

  req.on('end', async () => {
    if (res.writableEnded) return;

    let parsedBody = {};
    if (bodyData) {
      try {
        parsedBody = JSON.parse(bodyData);
      } catch (err) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        return res.end(
          JSON.stringify({
            success: false,
            message: 'Malformed JSON payload',
          })
        );
      }
    } else {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      return res.end(
        JSON.stringify({
          success: false,
          message: 'Empty request body',
        })
      );
    }

    const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1';
    const result = await processEnquiry(parsedBody, clientIp);

    res.statusCode = result.statusCode;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(result.payload));
  });
}
