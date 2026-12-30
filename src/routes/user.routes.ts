// imports
import { Router } from "express";

import {
 signUp,
 signIn,
 signOut,
 userDetails,
 verifyEmail,
 passwordReset
} from "../controllers/user.controllers.js";


// create router instance 
const router = Router();

// routes
router.post("/sign-up", signUp);
router.post("/sign-in", signIn);
router.post("/sign-out", signOut);
router.get("/user-detail", userDetails);
router.post("/email-verification", verifyEmail);
router.post("/reset-password", passwordReset);

// export router
export default router;

