// middleware/auth.middleware.js
 
// This is a middleware function
// Middleware has 3 parameters: req, res, next
// 'next' is a function — calling next() means 'continue to the controller'
const isAuthenticated = (req, res, next) => {
 
  // req.session.userId is set in auth.controller.js when user logs in
  // If it exists, the user IS logged in
  if (req.session.userId) {
 
    // User is authenticated — allow the request to continue
    // next() passes control to the next middleware or controller
    return next();
  }
 
  // If we reach here, user is NOT logged in
  // Return 401 Unauthorized and stop the request
  // The controller is NEVER called
  return res.status(401).json({
    success: false,
    message: 'Access denied. Please login first.'
  });
};
 
module.exports = isAuthenticated;
 
// ── HOW IT IS USED IN ROUTES ──────────────────────────────────
// const isAuthenticated = require('../middleware/auth.middleware');
// router.post('/', isAuthenticated, insertCar);
//                  ↑ This runs FIRST before insertCar
