import { fileURLToPath } from "node:url";
import path from "node:path";


export function createEnvPath() {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    const envPath = path.join(__dirname, "../../.env");

    console.log("source .env", envPath);

    return envPath;
}