// routes/service.routes.js
const express = require('express');
const router = express.Router();
const { insertService } = require('../controllers/service_controller');
const isAuthenticated = require('../middleware/auth_middleware');
 
// POST /api/services
router.post('/', isAuthenticated, insertService);
 
module.exports = router;
