// server/models/Notification.js

import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',                        // who receives this notification
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['grade', 'attendance', 'general', 'alert'],
      default: 'general',
    },
    read: {
      type: Boolean,
      default: false,                     // unread by default
    },
  },
  {
    timestamps: true,                     // createdAt = when notification was sent
  }
);

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;