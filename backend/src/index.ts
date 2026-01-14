import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import propertiesRouter from './routes/properties';
import { testConnection } from './models';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', propertiesRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend API is running' });
});

// Database health check
app.get('/health/db', async (req, res) => {
  const isConnected = await testConnection();
  if (isConnected) {
    res.json({ status: 'OK', message: 'Database connection successful' });
  } else {
    res.status(500).json({ status: 'ERROR', message: 'Database connection failed' });
  }
});

if (require.main === module) {
  // Test database connection on startup
  testConnection().then((connected) => {
    if (connected) {
      console.log('🗄️  Database connected successfully');
    } else {
      console.log('⚠️  Database connection failed - using fallback mode');
    }

    app.listen(PORT, () => {
      console.log(`🚀 Backend API server running on port ${PORT}`);
      console.log(`📊 Database: ${connected ? 'Connected' : 'Disconnected'}`);
    });
  });
}

export default app;