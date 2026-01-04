const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  year: { type: Number, required: true, min: 1, max: 4 },
  attendance: {
    totalClasses: { type: Number, default: 0 },
    attendedClasses: { type: Number, default: 0 }
  },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Student", studentSchema);
