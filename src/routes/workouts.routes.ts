// imports 
import { Router } from "express";

import {
  createWorkout,
  getWorkouts,
  getWorkout,
  updateWorkout,
  deleteWorkout
} from "../controllers/workouts.conrollers.js";

// create instance of route
const router = Router();

// create routes
router.post("/create-workout", createWorkout);
router.get("/get-workouts", getWorkouts);
router.get("/get-workout/:workoutId", getWorkout);
router.put("/update-workout/:workoutId", updateWorkout);
router.delete("/delete-workout/:workoutId", deleteWorkout);


// export router
export default router;