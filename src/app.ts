// imports
import express from "express";

import authRoutes from "./routes/user.routes.js";


// create express app
const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
// app.use("/api/workout", workoutRoutes);

// export express app
export default app;