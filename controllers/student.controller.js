const Student = require("../models/Student");
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    res.json({
      message: "Student deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.searchStudents = async (req, res) => {
  try {
    const { course, age } = req.query;
    let filter = {};
    if (course) filter.course = course;
    if (age) filter.age = age;
    const students = await Student.find(filter);
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};