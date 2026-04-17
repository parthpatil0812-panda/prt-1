import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use(cors());

// Serve static admin dashboard
app.use(express.static(path.join(__dirname, 'public')));

// Admin API routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const ADMIN_PORT = process.env.ADMIN_PORT || 5001;
app.listen(ADMIN_PORT, () => {
  console.log(`Admin Dashboard running on port ${ADMIN_PORT}`);
  console.log(`Open http://localhost:${ADMIN_PORT} in your browser`);
});
