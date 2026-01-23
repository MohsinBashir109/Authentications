import {
  signAccessToken,
  signRefreshToken,
} from "../../utils/helpers/tokens/tokensHelper.js";

import jwt from "jsonwebtoken";
import prisma from "../../config/db.js";

export const handleRefresh = async (req, res) => {
  const { refreshToken } = req.body;
  console.log("====================================");
  console.log(refreshToken);
  console.log("====================================");

  if (!refreshToken) {
    return res
      .status(400)
      .json({ success: false, message: "refreshToken required" });
  }

  try {
    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    if (payload.type !== "refresh") {
      return res
        .status(401)
        .json({ success: false, message: "Invalid refresh token" });
    }

    // optional: ensure user still exists
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    }

    const newAccessToken = signAccessToken(user);

    const newRefreshToken = signRefreshToken(user);

    return res.json({
      success: true,
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (err) {
    return res
      .status(401)
      .json({ success: false, message: "Refresh token expired/invalid" });
  }
};
