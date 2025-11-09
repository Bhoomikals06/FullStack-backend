// // // const express = require('express');
// // // const Job = require('../models/Job');
// // // const { protect } = require('../middleware/auth');

// // // const router = express.Router();

// // // // @route   GET /api/jobs
// // // // @desc    Get all jobs
// // // // @access  Private
// // // router.get('/', protect, async (req, res) => {
// // //   try {
// // //     const jobs = await Job.find({ isActive: true })
// // //       .populate('postedBy', 'name email')
// // //       .sort({ createdAt: -1 });

// // //     res.json(jobs);
// // //   } catch (error) {
// // //     console.error('Get jobs error:', error);
// // //     res.status(500).json({ message: 'Server error while fetching jobs' });
// // //   }
// // // });

// // // // @route   POST /api/jobs
// // // // @desc    Create a new job
// // // // @access  Private
// // // router.post('/', protect, async (req, res) => {
// // //   try {
// // //     const { title, description, company, lastDate } = req.body;

// // //     // Create new job
// // //     const job = new Job({
// // //       title,
// // //       description,
// // //       company,
// // //       lastDate: new Date(lastDate),
// // //       postedBy: req.user._id
// // //     });

// // //     await job.save();

// // //     // Populate the postedBy field before sending response
// // //     await job.populate('postedBy', 'name email');

// // //     res.status(201).json({
// // //       message: 'Job posted successfully',
// // //       job
// // //     });
// // //   } catch (error) {
// // //     console.error('Create job error:', error);
// // //     res.status(500).json({ message: 'Server error while creating job' });
// // //   }
// // // });

// // // // @route   GET /api/jobs/my-jobs
// // // // @desc    Get jobs posted by the logged-in user
// // // // @access  Private
// // // router.get('/my-jobs', protect, async (req, res) => {
// // //   try {
// // //     const jobs = await Job.find({ postedBy: req.user._id })
// // //       .populate('postedBy', 'name email')
// // //       .populate('applications.applicant', 'name email')
// // //       .sort({ createdAt: -1 });

// // //     res.json(jobs);
// // //   } catch (error) {
// // //     console.error('Get my jobs error:', error);
// // //     res.status(500).json({ message: 'Server error while fetching your jobs' });
// // //   }
// // // });

// // // module.exports = router;


// // // routes/jobs.js

// // const express = require('express');
// // const Job = require('../models/Job');
// // const { protect } = require('../middleware/auth');

// // const router = express.Router();

// // // @route   GET /api/jobs
// // // @desc    Get all active jobs (For general job seekers)
// // // @access  Private (but accessible by any logged-in user)
// // router.get('/', protect, async (req, res) => {
// //   try {
// //     const jobs = await Job.find({ isActive: true })
// //       .populate('postedBy', 'name email')
// //       .sort({ createdAt: -1 });

// //     res.json(jobs);
// //   } catch (error) {
// //     console.error('Get jobs error:', error);
// //     res.status(500).json({ message: 'Server error while fetching jobs' });
// //   }
// // });

// // // @route   POST /api/jobs
// // // @desc    Create a new job
// // // @access  Private
// // router.post('/', protect, async (req, res) => {
// //   try {
// //     const { title, description, company, lastDate } = req.body;

// //     // Create new job
// //     const job = new Job({
// //       title,
// //       description,
// //       company,
// //       lastDate: new Date(lastDate),
// //       postedBy: req.user._id
// //     });

// //     await job.save();

// //     // Populate the postedBy field before sending response
// //     await job.populate('postedBy', 'name email');

// //     // FIX: Send back the job object directly (instead of nested in {job: ...}) 
// //     // This makes the frontend update logic in Form.js cleaner and consistent
// //     res.status(201).json(job); 
    
// //   } catch (error) {
// //     console.error('Create job error:', error);
// //     res.status(500).json({ message: 'Server error while creating job' });
// //   }
// // });

// // // @route   GET /api/jobs/my-jobs
// // // @desc    Get jobs posted by the logged-in user (This is the route JobPosted should use)
// // // @access  Private
// // router.get('/my-jobs', protect, async (req, res) => {
// //   try {
// //     const jobs = await Job.find({ postedBy: req.user._id })
// //       .populate('postedBy', 'name email')
// //       .populate('applications.applicant', 'name email')
// //       .sort({ createdAt: -1 });

// //     res.json(jobs); // Returns the array of jobs posted by the user
// //   } catch (error) {
// //     console.error('Get my jobs error:', error);
// //     res.status(500).json({ message: 'Server error while fetching your jobs' });
// //   }
// // });

// // module.exports = router;




// // routes/jobs.js

// const express = require('express');
// const Job = require('../models/Job');
// const { protect } = require('../middleware/auth');

// const router = express.Router();

// // --- Existing GET and POST routes are here (omitted for brevity) ---

// // @route   GET /api/jobs/my-jobs
// // @desc    Get jobs posted by the logged-in user
// // @access  Private
// router.get('/my-jobs', protect, async (req, res) => {
//   try {
//     const jobs = await Job.find({ postedBy: req.user._id })
//       .populate('postedBy', 'name email')
//       .populate('applications.applicant', 'name email')
//       .sort({ createdAt: -1 });

//     res.json(jobs);
//   } catch (error) {
//     console.error('Get my jobs error:', error);
//     res.status(500).json({ message: 'Server error while fetching your jobs' });
//   }
// });

// // @route   PUT /api/jobs/:id
// // @desc    Update an existing job
// // @access  Private (Only the creator can update)
// router.put('/:id', protect, async (req, res) => {
//   try {
//     const jobId = req.params.id;
//     const { title, description, company, lastDate } = req.body;

//     const job = await Job.findById(jobId);

//     // 1. Check if job exists
//     if (!job) {
//       return res.status(404).json({ message: 'Job not found' });
//     }

//     // 2. Check if the logged-in user is the one who posted the job
//     if (job.postedBy.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ message: 'Not authorized to update this job' });
//     }

//     // 3. Update the job fields
//     job.title = title || job.title;
//     job.description = description || job.description;
//     job.company = company || job.company;
//     job.lastDate = lastDate ? new Date(lastDate) : job.lastDate;

//     await job.save();

//     // Populate the postedBy field before sending response
//     await job.populate('postedBy', 'name email');

//     res.json(job);
//   } catch (error) {
//     console.error('Update job error:', error);
//     res.status(500).json({ message: 'Server error while updating job' });
//   }
// });

// // @route   DELETE /api/jobs/:id
// // @desc    Delete a job
// // @access  Private (Only the creator can delete)
// router.delete('/:id', protect, async (req, res) => {
//   try {
//     const jobId = req.params.id;

//     const job = await Job.findById(jobId);

//     // 1. Check if job exists
//     if (!job) {
//       return res.status(404).json({ message: 'Job not found' });
//     }

//     // 2. Check if the logged-in user is the one who posted the job
//     if (job.postedBy.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ message: 'Not authorized to delete this job' });
//     }

//     // 3. Delete the job
//     await Job.deleteOne({ _id: jobId });

//     res.json({ message: 'Job successfully removed' });
//   } catch (error) {
//     console.error('Delete job error:', error);
//     res.status(500).json({ message: 'Server error while deleting job' });
//   }
// });


// module.exports = router;


// routes/jobs.js

const express = require('express');
const Job = require('../models/Job');
const { protect } = require('../middleware/auth');

const router = express.Router();

// --- GET /api/jobs (Get All Jobs) ---
router.get('/', protect, async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true })
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ message: 'Server error while fetching jobs' });
  }
});

// --- POST /api/jobs (Create New Job) ---
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, company, lastDate } = req.body;

    const job = new Job({
      title,
      description,
      company,
      lastDate: new Date(lastDate),
      postedBy: req.user._id
    });

    await job.save();
    await job.populate('postedBy', 'name email');

    // Return the created job object
    res.status(201).json(job); 
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ message: 'Server error while creating job' });
  }
});

// --- GET /api/jobs/my-jobs (Get User's Jobs) ---
router.get('/my-jobs', protect, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id })
      .populate('postedBy', 'name email')
      .populate('applications.applicant', 'name email')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    console.error('Get my jobs error:', error);
    res.status(500).json({ message: 'Server error while fetching your jobs' });
  }
});

// --- PUT /api/jobs/:id (Update Job) ---
router.put('/:id', protect, async (req, res) => {
  try {
    const jobId = req.params.id;
    const { title, description, company, lastDate } = req.body;

    const job = await Job.findById(jobId);

    // 1. Check if job exists
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // 2. Authorization check
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    // 3. Update fields
    job.title = title || job.title;
    job.description = description || job.description;
    job.company = company || job.company;
    job.lastDate = lastDate ? new Date(lastDate) : job.lastDate;

    await job.save();
    await job.populate('postedBy', 'name email');

    res.json(job);
  } catch (error) {
    console.error('Update job error:', error);
    if (error.name === 'CastError') {
      // Handles case where the ID format is invalid (e.g., too short/wrong format)
      return res.status(400).json({ message: 'Invalid Job ID format' });
    }
    res.status(500).json({ message: 'Server error while updating job' });
  }
});

// --- DELETE /api/jobs/:id (Delete Job) ---
router.delete('/:id', protect, async (req, res) => {
  try {
    const jobId = req.params.id;

    const job = await Job.findById(jobId);

    // 1. Check if job exists
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // 2. Authorization check
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    // 3. Delete the job
    await Job.deleteOne({ _id: jobId });

    res.json({ message: 'Job successfully removed' });
  } catch (error) {
    console.error('Delete job error:', error);
    if (error.name === 'CastError') {
      // Handles case where the ID format is invalid
      return res.status(400).json({ message: 'Invalid Job ID format' });
    }
    res.status(500).json({ message: 'Server error while deleting job' });
  }
});

module.exports = router;