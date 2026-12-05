import "dotenv/config";
import app from "./app.js";
import connectDatabase from "./config/db.js";

const port = Number(process.env.PORT) || 5001;

try {
  await connectDatabase();
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
} catch (error) {
  console.error("Unable to start the API:", error);
  process.exitCode = 1;
}
