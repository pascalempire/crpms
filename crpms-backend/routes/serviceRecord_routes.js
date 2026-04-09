// routes/serviceRecord.routes.js
const express = require('express');
const router = express.Router();
const {
  insertServiceRecord,
  getAllServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord
} = require('../controllers/serviceRecordController');
const isAuthenticated = require('../middleware/auth_middleware');
 
// POST   /api/service-records       → Insert new record
router.post('/', isAuthenticated, insertServiceRecord);
 
// GET    /api/service-records       → Get all records
router.get('/', isAuthenticated, getAllServiceRecords);
 
// GET    /api/service-records/:id   → Get one record by ID
router.get('/:id', isAuthenticated, getServiceRecordById);
 
// PUT    /api/service-records/:id   → Update a record
router.put('/:id', isAuthenticated, updateServiceRecord);
 
// DELETE /api/service-records/:id   → Delete a record
router.delete('/:id', isAuthenticated, deleteServiceRecord);
 
module.exports = router;
