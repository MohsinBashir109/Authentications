import {
  signAccessToken,
  signRefreshToken,
} from "../../utils/helpers/tokens/tokensHelper.js";

import bcrypt from "bcryptjs";
import prisma from "../../config/db.js";

export const handleSignin = async (req, res) => {
  const { email, password } = req.body;

  // 1) validate
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  // 2) find user
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "User does not exist",
    });
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.status(401).json({
      success: false,
      message: "Invalid password",
    });
  }

  // 4) create token

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  // 5) return response (do NOT send password back)
  return res.json({
    success: true,
    message: "Login successful",
    data: {
      user: { ...user },
      accessToken,
      refreshToken,
    },
  });
};
