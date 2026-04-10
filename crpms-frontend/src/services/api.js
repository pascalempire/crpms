// src/services/api.js

// import axios — our HTTP request library
import axios from 'axios';

// axios.create() creates a custom Axios instance
// baseURL: every request we make will start with this URL
// For example: API.get('/cars') becomes GET http://localhost:5000/api/cars
const API = axios.create({
  baseURL: 'http://localhost:5000/api',

  // withCredentials: true — CRITICAL for sessions!
  // This tells the browser to send the session cookie
  // with every request, so the backend knows we are logged in.
  // Without this, ALL protected routes return 401 Unauthorized.
  withCredentials: true
});

// export default — makes API available in other files
// Usage: import API from '../services/api'
export default API;
