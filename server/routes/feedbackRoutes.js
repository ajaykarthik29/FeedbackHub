
const express = require("express");
const router = express.Router();

const Feedback = require("../models/Feedback");
const {
  authMiddleware,
  adminMiddleware
} = require("../middleware/authMiddleware");

// Student submits feedback
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { course, rating, comment } = req.body;

    if (!course || !comment || rating === undefined) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (!Number.isInteger(Number(rating)) ||
        Number(rating) < 1 ||
        Number(rating) > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5"
      });
    }

    const feedback = await Feedback.create({
      studentId: req.user.id,
      course: course.trim(),
      rating: Number(rating),
      comment: comment.trim()
    });

    res.status(201).json({
      message: "Feedback submitted successfully",
      feedback
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Admin views all feedback
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate("studentId", "name email")
      .sort({ date: -1 });

    res.json(feedback);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
