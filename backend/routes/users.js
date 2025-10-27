const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Job = require('../models/Job');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// @route   GET /api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    res.json({
      status: 'success',
      data: { user }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while fetching profile'
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', [
  protect,
  body('name').optional().trim().isLength({ min: 2, max: 100 }),
  body('profile.phone').optional().isMobilePhone(),
  body('profile.location').optional().isString(),
  body('profile.bio').optional().isString(),
  handleValidationErrors
], async (req, res) => {
  try {
    const updates = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({
      status: 'success',
      message: 'Profile updated successfully',
      data: { user }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while updating profile'
    });
  }
});

// @route   GET /api/users/dashboard
// @desc    Get user dashboard data
// @access  Private
router.get('/dashboard', protect, async (req, res) => {
  try {
    let dashboardData = {};

    if (req.user.role === 'seeker') {
      // Job seeker dashboard
      const appliedJobs = await Job.find({
        'applications.applicant': req.user._id
      }).populate('postedBy', 'name company.name');

      const totalApplications = appliedJobs.length;
      const pendingApplications = appliedJobs.filter(job => 
        job.applications.find(app => 
          app.applicant.toString() === req.user._id.toString() && 
          app.status === 'pending'
        )
      ).length;

      dashboardData = {
        totalApplications,
        pendingApplications,
        appliedJobs: appliedJobs.slice(0, 5), // Recent 5 applications
        recentJobs: await Job.find({ isActive: true })
          .populate('postedBy', 'name company.name')
          .sort({ createdAt: -1 })
          .limit(5)
      };
    } else {
      // Employer dashboard
      const postedJobs = await Job.find({ postedBy: req.user._id });
      const totalApplications = postedJobs.reduce((sum, job) => sum + job.applications.length, 0);
      const activeJobs = postedJobs.filter(job => job.isActive).length;

      dashboardData = {
        totalJobs: postedJobs.length,
        activeJobs,
        totalApplications,
        recentJobs: postedJobs
          .sort((a, b) => b.createdAt - a.createdAt)
          .slice(0, 5)
      };
    }

    res.json({
      status: 'success',
      data: dashboardData
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while fetching dashboard data'
    });
  }
});

// @route   GET /api/users/my-jobs
// @desc    Get jobs posted by current employer
// @access  Private (Employers only)
router.get('/my-jobs', protect, async (req, res) => {
  try {
    if (req.user.role !== 'employer') {
      return res.status(403).json({
        status: 'error',
        message: 'Only employers can access this route'
      });
    }

    const jobs = await Job.find({ postedBy: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      status: 'success',
      data: { jobs }
    });
  } catch (error) {
    console.error('Get my jobs error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while fetching jobs'
    });
  }
});

// @route   GET /api/users/applications
// @desc    Get user's job applications
// @access  Private (Job seekers only)
router.get('/applications', protect, async (req, res) => {
  try {
    if (req.user.role !== 'seeker') {
      return res.status(403).json({
        status: 'error',
        message: 'Only job seekers can access this route'
      });
    }

    const jobs = await Job.find({
      'applications.applicant': req.user._id
    }).populate('postedBy', 'name company.name');

    const applications = jobs.map(job => {
      const application = job.applications.find(app => 
        app.applicant.toString() === req.user._id.toString()
      );
      return {
        job: {
          _id: job._id,
          title: job.title,
          company: job.company,
          location: job.location,
          type: job.type,
          postedBy: job.postedBy
        },
        application
      };
    });

    res.json({
      status: 'success',
      data: { applications }
    });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error while fetching applications'
    });
  }
});

module.exports = router;