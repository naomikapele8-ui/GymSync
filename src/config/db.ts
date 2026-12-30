import mongoose from "mongoose";
import dotenv from "dotenv";
import { createEnvPath } from "../utils/createEnvPath.js";


console.log("env: ", createEnvPath());

// load .env variables
dotenv.config({
    path: createEnvPath()
});


const connDB = async () => {
    try {

      
    if (!process.env.MONGODB_URI) {
        throw Error("Failed to load MONGODB_URI env variable");
    }

      const CONN = await mongoose.connect(process.env.MONGODB_URI);

      console.log(`Successfully connected to Database on host: ${CONN.connection.host}`);
    } catch (error) {
        if (error instanceof Error) {
            console.log(`Failed to connect to Database:  ${error.message}`);
            process.exit(1);
        }
        console.log(`Failed to connect to Database:  ${error}`);
        process.exit(1);
    }
}


export default connDB;