import {
  handleSignupServices,
  userAlreadyExist,
} from "../../services/AuthServices/signupServices.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const handleSignup = async (req, res) => {
  const { name, email, password } = req.body;
  console.log("Received signup request:", { name, email, password });

  if (!email || !password) {
    console.log("====================================");
    console.log("Email and password are required");
    console.log("====================================");
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }
  const existing = await userAlreadyExist(email);
  if (existing) {
    console.log("====================================");
    console.log("Email already in use");
    console.log("====================================");
    return res
      .status(409)
      .json({ success: false, message: "Email already in use" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await handleSignupServices(name, email, hashedPassword);
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "24h" },
  );
  return res.status(201).json({
    success: true,
    message: "User created successfully",
    user: {
      ...user,
      token,
    },
  });
};
