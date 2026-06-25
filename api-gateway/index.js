const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(morgan('dev'));

// Service URLs (should ideally be in .env)
const STUDENT_SERVICE_URL = process.env.STUDENT_SERVICE_URL || 'http://localhost:8001';
const COURSE_SERVICE_URL = process.env.COURSE_SERVICE_URL || 'http://localhost:8002';

// Routes to Student Service
app.use('/api/students', createProxyMiddleware({ target: STUDENT_SERVICE_URL, changeOrigin: true }));
app.use('/api/auth', createProxyMiddleware({ target: STUDENT_SERVICE_URL, changeOrigin: true }));

// Routes to Course Service
app.use('/api/courses', createProxyMiddleware({ target: COURSE_SERVICE_URL, changeOrigin: true }));
app.use('/api/enroll', createProxyMiddleware({ target: COURSE_SERVICE_URL, changeOrigin: true }));

app.get('/', (req, res) => {
    res.json({ message: 'EduSmart API Gateway is running' });
});

app.listen(PORT, () => {
    console.log(`API Gateway is running on port ${PORT}`);
});
