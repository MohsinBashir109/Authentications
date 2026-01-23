import { alreadyLoggedinRoutes } from "./routes/AuthRoutes/alreadyLoggedinRoutes.js";
import { authMiddleware } from "./middlewares/AuthMiddleWare/authMiddleware.js";
import cors from "cors";
import { emailVerificationRoutes } from "./routes/AuthRoutes/emailVerification.js";
import express from "express";
import { loginRoutes } from "./routes/AuthRoutes/login.js";
import { refreshRoutes } from "./routes/AuthRoutes/refreshroutes.js";
import { signupRoutes } from "./routes/AuthRoutes/signup.js";

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  // routes that do NOT need a token
  const openPaths = ["/auth/signup", "/auth/login", "/auth/refresh"];
  // If current request is one of the open paths, skip auth
  if (openPaths.some((p) => req.path.startsWith(p))) {
    return next();
  }
  //everything else needs token
  return authMiddleware(req, res, next);
});

app.use("/auth", signupRoutes);
app.use("/auth", loginRoutes);
app.use("/auth", emailVerificationRoutes);
app.use("/auth", refreshRoutes);
app.use("/auth", alreadyLoggedinRoutes);
app.use((err, req, res, next) => {
  console.error("Global error:", err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

export default app;
