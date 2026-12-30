// imports 
import { Request,Response } from "express";

import transporter from "../config/sendEmail.js";

// auth controllers

// =====================
// sign up user
// =====================

export async function signUp(req:Request<{},{},{},{}>, res: Response<{}>) {
  try {
    // const {} = req.body;

   const emailInfo = await transporter.sendMail(
    {
       from: "naomikaple8@gmail.com",
       to: "walu9963@gmail.com",
       subject: "This is a gymsync demo test subject",
       text: "this is a test from gymsync 30/12/2026"
    }
   );

    return res.status(201).json({message: emailInfo});
  } catch (error) {
    if (error instanceof Error) {
        console.log(`Failed to signup user ${error.message}`);
    }
    console.log(`Failed to signup user ${error}`);

    return res.status(500).json({error: "An error occured failed to signup user"})
  }
}


// =====================
// sign in user
// =====================

export function signIn(req:Request<{},{},{},{}>, res: Response<{}>) {
  try {
    const {} = req.body;

    return res.status(201).json({message: ""})
  } catch (error) {
    if (error instanceof Error) {
        console.log(`Failed to signup user ${error.message}`);
    }
    console.log(`Failed to signup user ${error}`);

    return res.status(500).json({error: "An error occured failed to signup user"})
  }
}


// =====================
// sign out user
// =====================

export function signOut(req:Request<{},{},{},{}>, res: Response<{}>) {
  try {
    const {} = req.body;

    return res.status(201).json({message: ""})
  } catch (error) {
    if (error instanceof Error) {
        console.log(`Failed to signup user ${error.message}`);
    }
    console.log(`Failed to signup user ${error}`);

    return res.status(500).json({error: "An error occured failed to signup user"})
  }
}


// =====================
// user details
// =====================

export function userDetails(req:Request<{},{},{},{}>, res: Response<{}>) {
  try {
    const {} = req.body;

    return res.status(201).json({message: ""})
  } catch (error) {
    if (error instanceof Error) {
        console.log(`Failed to signup user ${error.message}`);
    }
    console.log(`Failed to signup user ${error}`);

    return res.status(500).json({error: "An error occured failed to signup user"})
  }
}

// =====================
// email verification
// =====================

export function verifyEmail(req:Request<{},{},{},{}>, res: Response<{}>) {
  try {
    const {} = req.body;

    return res.status(201).json({message: ""})
  } catch (error) {
    if (error instanceof Error) {
        console.log(`Failed to signup user ${error.message}`);
    }
    console.log(`Failed to signup user ${error}`);

    return res.status(500).json({error: "An error occured failed to signup user"})
  }
}


// =====================
// reset password
// =====================

export function passwordReset(req:Request<{},{},{},{}>, res: Response<{}>) {
  try {
    // const {} = req.body;



    return res.status(201).json({message: ""})
  } catch (error) {
    if (error instanceof Error) {
        console.log(`Failed to signup user ${error.message}`);
    }
    console.log(`Failed to signup user ${error}`);

    return res.status(500).json({error: "An error occured failed to signup user"})
  }
}


