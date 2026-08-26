import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, getDBStatus } from './config/db.js';
import layoutRoutes from './routes/layoutRoutes.js';
import itemRoutes from './routes/itemRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/layouts', layoutRoutes);
app.use('/api/items', itemRoutes);

app.get('/', (req, res) => {
  res.json({
    name: 'MERN Stack App Platform API',
    version: '1.0.0',
    status: 'Running',
    database: getDBStatus() ? 'MongoDB' : 'Fallback File Storage',
    endpoints: {
      items: 'GET/POST /api/items',
      itemsById: 'PUT/DELETE /api/items/:id',
      layouts: 'GET/POST /api/layouts/current',
      health: 'GET /api/layouts/health'
    }
  });
});

// Start Server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 MERN Server is running on port ${PORT}`);
    console.log(`🌐 Items API: http://localhost:${PORT}/api/items`);
    console.log(`=============================================`);
  });
};

startServer();