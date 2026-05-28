const express = require('express');
const router = express.Router();

const {
  createJob,
  getJobs,
  getSingleJob,
} = require('../controllers/jobController');

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.post(
  '/',
  authMiddleware,
  roleMiddleware('recruiter'),
  createJob
);

router.get('/', getJobs);
router.get('/:id', getSingleJob);

module.exports = router;