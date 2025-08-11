
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Route imports
const orderRoutes = require('./routes/orders');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const contactRoutes = require('./routes/contact');
const enquiryRoutes = require('./routes/enquiry');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nova-gadget', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Routes
app.use('/api/products', productRoutes);  // ✅ Uncommented products route
app.use('/api/cart', cartRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/enquiry', enquiryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', dbState: mongoose.connection.readyState });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));






// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const helmet = require('helmet');
// const rateLimit = require('express-rate-limit');
// const mongoSanitize = require('express-mongo-sanitize');
// const { errors } = require('celebrate');
// const connectDB = require('./config/db');
// const { requestLogger, errorLogger } = require('./middleware/logger');

// // Route imports
// const userRoutes = require('./routes/users');
// const productRoutes = require('./routes/products');
// const orderRoutes = require('./routes/orders');
// const cartRoutes = require('./routes/cart');
// const contactRoutes = require('./routes/contact');
// const enquiryRoutes = require('./routes/enquiry');

// const app = express();

// // ======================
// //      Middleware
// // ======================

// // Security Middleware
// app.use(helmet());
// app.use(cors({
//   origin: process.env.CORS_ORIGIN || '*',
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
// }));

// // Rate Limiting
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 200, // limit each IP to 200 requests per windowMs
//   standardHeaders: true,
//   legacyHeaders: false
// });
// app.use(limiter);

// // Body Parsing and Data Sanitization
// app.use(express.json({ limit: '10kb' }));
// app.use(mongoSanitize({
//   replaceWith: '_'
// }));

// // Request Logging
// app.use(requestLogger);

// // ======================
// //        Routes
// // ======================

// // API Routes
// app.use('/api/v1/users', userRoutes);
// app.use('/api/v1/products', productRoutes);
// app.use('/api/v1/orders', orderRoutes);
// app.use('/api/v1/cart', cartRoutes);
// app.use('/api/v1/contact', contactRoutes);
// app.use('/api/v1/enquiry', enquiryRoutes);

// // Health Check Endpoint
// app.get('/api/v1/health', (req, res) => {
//   res.status(200).json({
//     status: 'healthy',
//     timestamp: new Date().toISOString(),
//     uptime: process.uptime()
//   });
// });

// // ======================
// //     Error Handling
// // ======================

// // Error Logging
// app.use(errorLogger);

// // Joi Validation Errors
// app.use(errors());

// // 404 Handler
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     error: 'Endpoint not found',
//     documentation: process.env.API_DOCS_URL || 'https://your-api-docs.com'
//   });
// });

// // Global Error Handler
// app.use((err, req, res, next) => {
//   const statusCode = err.statusCode || 500;
//   const message = process.env.NODE_ENV === 'production'
//     ? 'An unexpected error occurred'
//     : err.message;

//   res.status(statusCode).json({
//     success: false,
//     error: message,
//     ...(process.env.NODE_ENV !== 'production' && {
//       stack: err.stack,
//       details: err
//     })
//   });
// });

// // ======================
// //    Server Startup
// // ======================

// // Database connection and server start
// connectDB()
//   .then(() => {
//     const PORT = process.env.PORT || 5000;
//     const server = app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//       console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
//       console.log(`🛡️  CORS Origin: ${process.env.CORS_ORIGIN || '*'}`);
//     });

//     // Graceful shutdown
//     process.on('SIGTERM', () => {
//       console.log('🛑 SIGTERM received. Shutting down gracefully...');
//       server.close(() => {
//         console.log('🔒 HTTP server closed');
//         mongoose.connection.close(false, () => {
//           console.log('📦 MongoDB connection closed');
//           process.exit(0);
//         });
//       });
//     });
//   })
//   .catch(err => {
//     console.error('❌ Failed to initialize application:', err);
//     process.exit(1);
//   });

// module.exports = app;