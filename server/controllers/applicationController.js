const Application = require('../models/Application');

exports.applyJob = async (req, res) => {
  try {
    const application = await Application.create({
      applicant: req.user.id,
      job: req.params.jobId,
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('applicant', 'name email')
      .populate('job', 'title company');

    res.json(applications);
  } catch (error) {
    res.status(500).json(error);
  }
};