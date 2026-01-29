require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { randomUUID } = require('crypto');

const routes = require('./routes/route');

const app = express();

/* ---------- Basic Security & Parsing ---------- */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/* ---------- CORS (Gateway level) ---------- */
app.use(cors({
  origin: '*', // restrict later to frontend domain
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: [
    'Accept',
    'Authorization',
    'Content-Type',
    'X-Requested-With',
    'x-request-id'
  ]
}));

/* ---------- Request ID (Tracing) ---------- */
app.use((req, res, next) => {
  const requestId = req.headers['x-request-id'] || randomUUID();
  req.headers['x-request-id'] = requestId;
  res.setHeader('x-request-id', requestId);
  next();
});

/* ---------- Request Logging ---------- */
app.use((req, res, next) => {
  console.log(`[${process.pid}] ${req.method} ${req.originalUrl}`);
  next();
});

/* ---------- Routes ---------- */
app.use('/', routes);

/* ---------- Health Check ---------- */
app.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    pid: process.pid,
    uptime: process.uptime()
  });
});

/* ---------- Global Error Handler ---------- */
app.use((err, req, res, next) => {
  console.error('Gateway error:', err.message);

  res.status(err.status || 500).json({
    error: 'Internal Server Error',
    requestId: req.headers['x-request-id']
  });
});

/* ---------- Start Server ---------- */
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
