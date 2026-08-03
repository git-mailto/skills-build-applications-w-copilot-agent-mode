import express from 'express';
import mongoose from 'mongoose';
import { apiBaseUrl, port } from './config/api';
import apiRoutes from './routes/apiRoutes';

const app = express();
const mongoUri = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/octofit_db';

app.use((_request, response, next) => {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
app.use(express.json());
app.use('/api', apiRoutes);

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    message: 'OctoFit Tracker API is running',
    baseUrl: apiBaseUrl,
  });
});

async function startServer() {
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
    app.listen(port, () => {
      console.log(`Backend listening at ${apiBaseUrl}`);
    });
  } catch (error) {
    console.error('MongoDB connection failed', error);
    process.exit(1);
  }
}

void startServer();

export default app;