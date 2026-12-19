const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      validate: {
  validator: (value) => value.trim().length > 0,
  message: 'Task title cannot be empty',
},
      minlength: [3, 'Title must be at least 3 characters long'],
      maxlength: [100, 'Title cannot be longer than 100 characters'],
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot be longer than 500 characters'],
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed'],
      default: 'Pending',
    },
    dueDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);