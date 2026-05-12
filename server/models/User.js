// server/models/User.js

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,                          // removes accidental whitespace
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,                        // no two users with same email
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,                       // NEVER returned in queries by default
    },
    role: {
      type: String,
      enum: ['admin', 'faculty', 'student'], // only these three values allowed
      default: 'student',
    },
    isActive: {
      type: Boolean,
      default: true,                       // admin can deactivate accounts
    },
    lastLogin: {
      type: Date,
    },
    refreshToken: {
      type: String,
      select: false,                       // never expose refresh token in API
    },
  },
  {
    timestamps: true,   // auto adds createdAt and updatedAt fields
  }
);

// ── Pre-save hook ──────────────────────────────────────────
// Runs BEFORE every .save() call
// Hashes the password if it was modified (or is new)
// Replace the old pre-save hook with this
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// ── Instance method ────────────────────────────────────────
// Called as: user.comparePassword(enteredPassword)
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;