const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const session = require('express-session');
const cors = require('cors');

const authRoutes = require('./routes/auth_routes');
const carRoutes = require('./routes/car_routes');
const serviceRoutes = require('./routes/service_routes');
const serviceRecordRoutes = require('./routes/serviceRecord_routes');
const paymentRoutes = require('./routes/payment_routes');

const app = express();

// Connect to MongoDB
connectDB();


app.use(express.json()); // Middleware to parse JSON bodies

app.use(cors({
  origin: 'http://localhost:5173/',  // React app URL
  credentials: true                  // Allow cookies (needed for sessions)
}));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET, // Secret key to sign the session cookie
  resave: false,          // Don't save session if nothing changed
  saveUninitialized: false, // Don't create session until data is stored
  cookie: {
    secure: false,        // Set to true in production with HTTPS
    maxAge: 1000 * 60 * 60 * 24  // Session expires in 24 hours (milliseconds)
  }
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/service-records', serviceRecordRoutes);
app.use('/api/payments', paymentRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
});