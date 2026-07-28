import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { enquiryExpressHandler } from './server/enquiryExpressHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Body parsing with 100kb limit
app.use(express.json({ limit: '100kb' }));

// Block public access to data directory
app.use('/data', (req, res) => {
  res.status(403).json({ success: false, message: 'Forbidden' });
});

// API endpoint for form submission
app.post('/api/enquiry', enquiryExpressHandler);

// Handle other HTTP methods on /api/enquiry
app.all('/api/enquiry', (req, res) => {
  res.setHeader('Allow', 'POST');
  res.status(405).json({
    success: false,
    message: 'Method Not Allowed. Only POST requests are supported.',
  });
});

// Serve static frontend assets from dist/
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

// SPA fallback for client-side routing
app.get('*', (req, res) => {
  const indexPath = path.join(distPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.status(404).send('Application build not found. Please run "npm run build" first.');
    }
  });
});

app.listen(PORT, () => {
  console.log(`Manas Advertising Production Server running on http://localhost:${PORT}`);
});
