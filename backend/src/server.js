import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 5000;

try {
  if (!process.env.JWT_SECRET || !process.env.MONGODB_URI) throw new Error("MONGODB_URI and JWT_SECRET must be configured");
  await connectDB();
  app.listen(port, () => console.log(`Fashion Mart API listening on port ${port}`));
} catch (error) {
  console.error("API startup failed:", error.message);
  process.exitCode = 1;
}
