// controllers/service.controller.js
const Service = require('../models/Service');
 
// POST /api/services
const insertService = async (req, res) => {
  try {
    const { ServiceCode, ServiceName, ServicePrice } = req.body;
 
    if (!ServiceCode || !ServiceName || !ServicePrice) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }
 
    // Validate price is a positive number
    if (isNaN(ServicePrice) || ServicePrice <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid price' });
    }
 
    const service = await Service.create({ ServiceCode, ServiceName, ServicePrice });
 
    res.status(201).json({
      success: true,
      message: 'Service added successfully',
      data: service
    });
 
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Service code already exists' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};
 
module.exports = { insertService };
