// server/models/ActivityLog.js

import mongoose from 'mongoose';

const activityLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',                        // who performed the action
      required: true,
    },
    action: {
      type: String,
      required: true,
      // examples: 'LOGIN', 'GRADE_POSTED', 'ATTENDANCE_MARKED', 'STUDENT_ADDED'
    },
    target: {
      type: String,                       // what was affected, e.g. "Student: 24BRS1342"
      default: '',
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,  // any extra data as a flexible object
      default: {},
    },
    ipAddress: {
      type: String,                       // where the request came from
    },
  },
  {
    timestamps: true,                     // createdAt = when action happened
  }
);

const ActivityLog = mongoose.model('ActivityLog', activityLogSchema);
export default ActivityLog;