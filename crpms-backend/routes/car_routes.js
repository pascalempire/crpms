// routes/car.routes.js
const express = require('express');
const router = express.Router();
const { insertCar } = require('../controllers/car_controller');
 
// isAuthenticated middleware — MUST be logged in to insert a car
const isAuthenticated = require('../middleware/auth_middleware');
 
// POST /api/cars
// isAuthenticated runs first, then insertCar (if authenticated)
router.post('/', isAuthenticated, insertCar);
 
module.exports = router;
