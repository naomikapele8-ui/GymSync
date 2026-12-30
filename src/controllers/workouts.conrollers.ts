// imports 
import { Request, Response } from "express";

// workouts controllers

// =====================
// create workout
// =====================
export function createWorkout(req: Request,res: Response) {
    try {
       const {title,sets,reps,load} = req.body; 
    } catch (error) {
        if (error instanceof Error) {
            console.log(`Failed to create workout ${error.message}`);
        }
        console.log(`Failed to create workout ${error}`);
        return res.status(500).json({error: "An error occured, failed to create workout"});

    }
}


// =====================
// get workouts
// =====================

export function getWorkouts(req: Request,res: Response) {
    try {
        
    } catch (error) {
        if (error instanceof Error) {
            console.log(`Failed to get workout ${error.message}`);
        }
        console.log(`Failed to gets workout ${error}`);
        return res.status(500).json({error: "An error occured, failed to create workout"});

    }
}


// =====================
// get workouts
// =====================

export function getWorkout(req: Request,res: Response) {
    try {
     const { workoutId} = req.params;
        
    } catch (error) {
        if (error instanceof Error) {
            console.log(`Failed to get workout ${error.message}`);
        }
        console.log(`Failed to gets workout ${error}`);
        return res.status(500).json({error: "An error occured, failed to get workout"});

    }
}


// =====================
// update workout
// =====================

export function updateWorkout(req: Request,res: Response) {
    try {
     const { workoutId} = req.params;
     const updatedWorkout = req.body;
        
    } catch (error) {
        if (error instanceof Error) {
            console.log(`Failed to create workout ${error.message}`);
        }
        console.log(`Failed to create workout ${error}`);
        return res.status(500).json({error: "An error occured, failed to create workout"});

    }
}



// =====================
// delete workout
// =====================


export function deleteWorkout(req: Request,res: Response) {
    try {
     const { workoutId} = req.params;
        
    } catch (error) {
        if (error instanceof Error) {
            console.log(`Failed to delete workout ${error.message}`);
        }
        console.log(`Failed to delete workout ${error}`);
        return res.status(500).json({error: "An error occured, failed to delete workout"});

    }
}
