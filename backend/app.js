import express from 'express';
import cors from 'cors';
import authRoutes from './auth-routes.js';
import analysisRoutes from './analysis-routes.js';

const allowedOrigins = [
  process.env.FRONTEND_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    try {
      const { hostname, port } = new URL(origin);
      const isLocalDevOrigin =
        port === '5173' &&
        (hostname === 'localhost' ||
          hostname === '127.0.0.1' ||
          hostname.endsWith('.localhost'));

      callback(null, isLocalDevOrigin);
    } catch {
      callback(null, false);
    }
  },
  credentials: true,
};

const app = express();

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const healthCheck = (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
};

app.get('/health', healthCheck);
app.get('/api/health', healthCheck);

// The unprefixed mounts support Vercel Services if the route prefix is stripped.
app.use('/auth', authRoutes);
app.use('/analyze', analysisRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/analyze', analysisRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

export default app;
