// imports
import nodemailer from "nodemailer";
import dotenv from "dotenv";

import { createEnvPath } from "../utils/createEnvPath.js";



dotenv.config({  
    path: createEnvPath()
});

console.log(
    {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD
    }
)

// config nodemailer
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASSWORD
    }
});


export default transporter;