// controllers/serviceRecord.controller.js
const ServiceRecord = require('../models/ServiceRecord');
const Car = require('../models/Car');
const Service = require('../models/Service');
 
// ── INSERT ─────────────────────────────────────────────────────
// POST /api/service-records
const insertServiceRecord = async (req, res) => {
  try {
    const { RecordNumber, CarPlate, ServiceCode, ServiceDate } = req.body;
 
    if (!RecordNumber || !CarPlate || !ServiceCode) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }
 
    // Verify the Car exists before creating the record
    // findById() searches by MongoDB _id
    const carExists = await Car.findById(CarPlate);
    if (!carExists) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }
 
    // Verify the Service exists
    const serviceExists = await Service.findById(ServiceCode);
    if (!serviceExists) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
 
    const record = await ServiceRecord.create({
      RecordNumber,
      CarPlate,      // Stores the Car's MongoDB _id
      ServiceCode,   // Stores the Service's MongoDB _id
      ServiceDate: ServiceDate || new Date()
    });
 
    res.status(201).json({ success: true, message: 'Record created', data: record });
 
  } catch (error) {
    
    res.status(500).json({ success: false, message: error.message });
  }
};
 
// ── GET ALL ────────────────────────────────────────────────────
// GET /api/service-records
const getAllServiceRecords = async (req, res) => {
  try {
    // find({}) = find ALL documents (empty filter = no condition)
    // .populate('CarPlate') replaces the _id with the full Car document
    // .populate('ServiceCode') replaces the _id with the full Service document
    const records = await ServiceRecord
      .find({})
      .populate('CarPlate', 'PlateNumber Model DriverPhone MechanicName')
      //          ↑ field  ↑ only return these fields from Car (projection)
      .populate('ServiceCode', 'ServiceName ServicePrice')
      .sort({ ServiceDate: -1 }); // -1 = newest first
 
    res.json({ success: true, count: records.length, data: records });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
// ── GET ONE ────────────────────────────────────────────────────
// GET /api/service-records/:id
const getServiceRecordById = async (req, res) => {
  try {
    // req.params.id is the :id from the URL
    // Example URL: GET /api/service-records/507f1f77bcf86cd799439011
    const record = await ServiceRecord
      .findById(req.params.id)
      .populate('CarPlate')
      .populate('ServiceCode');
 
    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
 
    res.json({ success: true, data: record });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
// ── UPDATE ─────────────────────────────────────────────────────
// PUT /api/service-records/:id
const updateServiceRecord = async (req, res) => {
  try {
    const { ServiceDate, CarPlate, ServiceCode } = req.body;
 
    // findByIdAndUpdate(id, newData, options)
    // { new: true } — returns the UPDATED document, not the old one
    // { runValidators: true } — runs schema validation on update
    const record = await ServiceRecord.findByIdAndUpdate(
      req.params.id,
      { ServiceDate, CarPlate, ServiceCode },
      { new: true, runValidators: true }
    );
 
    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
 
    res.json({ success: true, message: 'Record updated', data: record });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
// ── DELETE ─────────────────────────────────────────────────────
// DELETE /api/service-records/:id
const deleteServiceRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndDelete(req.params.id);
 
    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
 
    res.json({ success: true, message: 'Record deleted successfully' });
 
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
module.exports = {
  insertServiceRecord,
  getAllServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord
};
