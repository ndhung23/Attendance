const express = require('express');
const router = express.Router();
const { checkIn, history } = require('../controllers/attendance.controller');
// TODO: add auth middleware
router.post('/checkin', checkIn);
router.get('/history/:userId', history);
module.exports = router;
