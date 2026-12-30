// imports
import dotenv from "dotenv";

import app from "./app.js";
import connDB from "./config/db.js";
import { createEnvPath } from "./utils/createEnvPath.js";
import transporter from "./config/sendEmail.js";


dotenv.config({
    path: createEnvPath()
})

// connect to database and start dev server
connDB()
.then( async () => {


   try {

const emailStatus = await transporter.verify();

console.log(emailStatus ? "connected email gmail" : "failed to connect");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`)
    });
   } catch (error) {
    console.log("error connecting to email: ", error)
   }
});
