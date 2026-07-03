import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'backend' });
});

// Routes
app.use('/api', authRoutes);
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
