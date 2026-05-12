// server/models/Student.js

import mongoose from 'mongoose';

// Sub-schema for individual attendance records
const attendanceSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',                        // references Course collection
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late'],
    required: true,
  },
});

// Sub-schema for individual grade records
const gradeSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  marks: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  grade: {
    type: String,                         // computed: A, B, C, D, F
  },
  remarks: {
    type: String,
    default: '',
  },
  postedAt: {
    type: Date,
    default: Date.now,
  },
});

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',                        // links to the User document
      required: true,
      unique: true,                       // one Student profile per User
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    semester: {
      type: Number,
      required: true,
      min: 1,
      max: 8,
    },
    courses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',                    // array of course references
      },
    ],
    attendance: [attendanceSchema],       // embedded attendance records
    grades: [gradeSchema],                // embedded grade records
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model('Student', studentSchema);
export default Student;