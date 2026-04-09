// routes/payment.routes.js
const express = require('express');
const router = express.Router();
const { insertPayment, generateBill, monthlyReport } = require('../controllers/payment_controller');
const isAuthenticated = require('../middleware/auth_middleware');
 
// POST /api/payments               → Record a payment
router.post('/', isAuthenticated, insertPayment);
 
// GET  /api/payments/report        → Monthly report
// IMPORTANT: This route MUST come BEFORE /:paymentId
// Otherwise Express thinks 'report' is a :paymentId
router.get('/report', isAuthenticated, monthlyReport);
 
// GET  /api/payments/bill/:paymentId  → Generate bill
router.get('/bill/:paymentId', isAuthenticated, generateBill);
 
module.exports = router;
