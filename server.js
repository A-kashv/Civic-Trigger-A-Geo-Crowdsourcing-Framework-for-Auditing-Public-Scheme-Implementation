import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, ".env") });

if (process.argv.includes("--in-memory")) {
  process.env.USE_IN_MEMORY_DB = "true";
}
import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { seedInitialData } from "./services/seedService.js";

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await connectDatabase();
    await seedInitialData();

    app.listen(PORT, () => {
      console.log(`CivicTrigger backend listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start CivicTrigger backend:", error.message);
    console.error(
      "Tip: Ensure MongoDB is running locally at MONGODB_URI, set a MongoDB Atlas URI in backend/.env, or set USE_IN_MEMORY_DB=true for a zero-setup demo."
    );
    process.exit(1);
  }
}

startServer();
