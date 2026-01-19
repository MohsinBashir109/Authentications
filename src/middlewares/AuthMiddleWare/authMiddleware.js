import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      success: false,
      message: "Token missing. Send: Authorization: Bearer <token>",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { userId, email, role... }
    return next();
  } catch (err) {
    // Optional: differentiate expired vs invalid
    const message =
      err.name === "TokenExpiredError" ? "Token expired" : "Invalid token";

    return res.status(401).json({
      success: false,
      message,
    });
  }
};
