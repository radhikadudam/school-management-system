const Student = require("../models/Student");

// CREATE
exports.addStudent = async (req, res) => {
  try {
    const { name, class: studentClass, age } = req.body;

    if (!name || !studentClass || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const student = new Student(req.body);
    await student.save();

    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: "Error creating student" });
  }
};

// READ
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: "Error fetching students" });
  }
};

// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: "Error updating student" });
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting student" });
  }
};