import jwt from "jsonwebtoken";

export const signAccessToken = (user) => {
  return jwt.sign(
    { userId: user.id, email: user.email, type: "access" },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.ACCESS_EXPIRES || "15m" },
  );
};

export const signRefreshToken = (user) => {
  return jwt.sign(
    { userId: user.id, type: "refresh" },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.REFRESH_EXPIRES || "30d" },
  );
};
