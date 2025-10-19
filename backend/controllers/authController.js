import User from "../models/User.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const user = await User.create({ name, email, password });

    // Create email verification token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    // Create verification URL
    const verifyURL = `http://localhost:5000/api/auth/verify-email/${token}`;

    // Send email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verify Your Email - AI Health App",
      html: `<h2>Welcome ${name}!</h2>
             <p>Click below to verify your email:</p>
             <a href="${verifyURL}">${verifyURL}</a>`,
    };

    await transporter.sendMail(mailOptions);

    res.status(201).json({ message: "Signup successful! Check your email for verification link." });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Signup failed." });
  }
};
