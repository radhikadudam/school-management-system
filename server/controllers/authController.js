const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register (for testing)
// exports.register = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const admin = new Admin({
//       email,
//       password: hashedPassword
//     });

//     await admin.save();
//     res.json({ message: "Admin registered" });
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };
exports.register = async (req, res) => {
  try {
    const existing = await Admin.findOne({ email: "admin@gmail.com" });

    if (existing) {
      return res.json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    const admin = new Admin({
      email: "admin@gmail.com",
      password: hashedPassword
    });

    await admin.save();

    res.json({ message: "Admin created" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "1d"
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json(err);
  }
};














