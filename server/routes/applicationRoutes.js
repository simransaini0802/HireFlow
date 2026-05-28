const express = require('express');
const router = express.Router();

const {
  applyJob,
  getApplications,
} = require('../controllers/applicationController');

const authMiddleware = require('../middleware/authMiddleware');

router.post('/:jobId', authMiddleware, applyJob);
router.get('/', authMiddleware, getApplications);

module.exports = router
