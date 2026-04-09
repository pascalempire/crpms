// controllers/payment.controller.js
const Payment = require('../models/Payment');
const ServiceRecord = require('../models/ServiceRecord');
 
// ── INSERT PAYMENT ──────────────────────────────────────────────
// POST /api/payments
const insertPayment = async (req, res) => {
  try {
    const { PaymentNumber, ServiceRecord: recordId, AmountPaid, PaymentDate, ReceivedBy } = req.body;
 
    if (!PaymentNumber || !recordId || !AmountPaid || !ReceivedBy) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }
 
    // Verify the ServiceRecord exists
    const record = await ServiceRecord.findById(recordId);
    if (!record) {
      return res.status(404).json({ success: false, message: 'ServiceRecord not found' });
    }
 
    const payment = await Payment.create({
      PaymentNumber,
      ServiceRecord: recordId,
      AmountPaid,
      PaymentDate: PaymentDate || new Date(),
      ReceivedBy  // The name of the person who received the payment
    });
 
    res.status(201).json({ success: true, message: 'Payment recorded', data: payment });
 
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Payment number already exists' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};
 
// ── GENERATE BILL ───────────────────────────────────────────────
// GET /api/payments/bill/:paymentId
// The bill shows all info about the repair + who received the payment
const generateBill = async (req, res) => {
  try {
    // Chain .populate() calls to get nested data
    // Payment → ServiceRecord → Car AND Service
    const payment = await Payment
      .findById(req.params.paymentId)
      .populate({
        path: 'ServiceRecord',          // Populate the ServiceRecord field
        populate: [
          { path: 'CarPlate' },         // Then populate Car inside ServiceRecord
          { path: 'ServiceCode' }       // Then populate Service inside ServiceRecord
        ]
      });
 
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }
 
    // Build a clean, human-readable bill object
    const bill = {
      title: 'SMARTPARK GARAGE - CAR REPAIR BILL',
      location: 'Rubavu District, Western Province, Rwanda',
      billNumber: payment.PaymentNumber,
      paymentDate: payment.PaymentDate,
 
      // Car information
      car: {
        plateNumber: payment.ServiceRecord.CarPlate.PlateNumber,
        model: payment.ServiceRecord.CarPlate.Model,
        type: payment.ServiceRecord.CarPlate.type,
        year: payment.ServiceRecord.CarPlate.ManufacturingYear,
        driverPhone: payment.ServiceRecord.CarPlate.DriverPhone
      },
 
      // Service information
      service: {
        serviceName: payment.ServiceRecord.ServiceCode.ServiceName,
        servicePrice: payment.ServiceRecord.ServiceCode.ServicePrice,
        serviceDate: payment.ServiceRecord.ServiceDate
      },
 
      // Payment information
      amountPaid: payment.AmountPaid,
 
      // THE RECEIVER — required by exam
      receivedBy: payment.ReceivedBy,
 
      status: 'PAID'
    };
 
    res.json({ success: true, bill });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
// ── MONTHLY REPORT ─────────────────────────────────────────────
// GET /api/payments/monthly-report?year=2025&month=5
// Uses MongoDB Aggregation Pipeline — like SQL GROUP BY
const monthlyReport = async (req, res) => {
  try {
    // Read year and month from query parameters
    // Example URL: /api/payments/monthly-report?year=2025&month=5
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const month = parseInt(req.query.month) || new Date().getMonth() + 1;
 
    // Create date range for the requested month
    const startDate = new Date(year, month - 1, 1);    // First day of month
    const endDate   = new Date(year, month, 1);         // First day of NEXT month
 
    // MongoDB Aggregation Pipeline
    // An array of stages — each stage transforms the data
    const report = await Payment.aggregate([

      // STAGE 1: $match — Filter documents (like SQL WHERE)
      // Only include payments within our date range
      {
        $match: {
          PaymentDate: { $gte: startDate, $lt: endDate }
          // $gte = greater than or equal (>=)
          // $lt  = less than (<)
        }
      },
 
      // STAGE 2: $lookup — Join with ServiceRecord collection
      // Like SQL JOIN — fetches related data from another collection
      {
        $lookup: {
          from: 'servicerecords',   // Collection to join (lowercase plural)
          localField: 'ServiceRecord', // Field in Payment
          foreignField: '_id',      // Field in ServiceRecord to match
          as: 'recordData'          // Name for the joined data array
        }
      },
 
      // STAGE 3: $unwind — Flatten the array created by $lookup
      // $lookup returns an array; $unwind makes one document per element
      { $unwind: '$recordData' },
 
      // STAGE 4: $lookup again — Join with Service collection
      {
        $lookup: {
          from: 'services',
          localField: 'recordData.ServiceCode',
          foreignField: '_id',
          as: 'serviceData'
        }
      },
      { $unwind: '$serviceData' },
 
      // STAGE 5: $lookup — Join with Car collection
      {
        $lookup: {
          from: 'cars',
          localField: 'recordData.CarPlate',
          foreignField: '_id',
          as: 'carData'
        }
      },
      { $unwind: '$carData' },
 
      // STAGE 6: $group — Group by date and sum amounts (like SQL GROUP BY)
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$PaymentDate' } },
            service: '$serviceData.ServiceName'
          },
          totalRevenue: { $sum: '$AmountPaid' }, // $sum adds up all values
          totalCars:    { $sum: 1 },              // Count payments
          payments: {
            $push: {
              paymentNumber: '$PaymentNumber',
              carPlate: '$carData.PlateNumber',
              amountPaid: '$AmountPaid',
              receivedBy: '$ReceivedBy'
            }
          }
        }
      },
 
      // STAGE 7: $sort — Sort results by date
      { $sort: { '_id.date': 1 } }
    ]);
 
    // Calculate the grand total from all groups
    const grandTotal = report.reduce((sum, r) => sum + r.totalRevenue, 0);
 
    res.json({
      success: true,
      period: `${year}-${String(month).padStart(2, '0')}`,
      grandTotal,
      reportData: report
    });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
module.exports = { insertPayment, generateBill, monthlyReport };
