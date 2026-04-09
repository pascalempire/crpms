// controllers/auth.controller.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
 
// ── SEED ADMIN (Run ONCE to create the admin account) ─────────
// This creates the admin if no user exists
// Call via: POST /api/auth/seed
const createAdmin = async (req, res) => {
  try {
    const existing = await User.findOne({ username: 'admin' });
    if (existing) {
      return res.json({ message: 'Admin already exists' });
    }
 
    // Create admin — password will be auto-hashed by the pre-save hook
    const admin = await User.create({
      username: 'admin',
      password: 'Admin@12345'  // This gets hashed automatically
    });
    res.status(201).json({ message: 'Admin created', username: admin.username });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
 
// ── LOGIN ──────────────────────────────────────────────────────
const login = async (req, res) => {
  try {
    // Destructure — extract 'username' and 'password' from request body
    const { username, password } = req.body;
 
    // Validate that both fields are provided
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }
 
    // findOne() finds the first user with this username
    // If not found, user is null
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
 
    // bcrypt.compare() checks if the plain password matches the hash
    // It re-hashes the plain password and compares — one-way
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
 
    // Store user ID in the session — this 'logs in' the user
    // express-session saves this and gives the browser a cookie
    req.session.userId = user._id;
    req.session.username = user.username;
 
    res.json({ success: true, message: 'Login successful', username: user.username });


     
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
 
// ── LOGOUT ─────────────────────────────────────────────────────
const logout = (req, res) => {
  // req.session.destroy() clears the session from the server
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed' });
    }
    res.json({ success: true, message: 'Logged out successfully' });
  });
};
 
// Export all three functions
module.exports = { createAdmin, login, logout };
