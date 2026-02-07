import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const options = {
};

export const paymentConn = mongoose.createConnection(process.env.PAYMENT_DB_URI, options);

paymentConn.on("connected", () => {
  console.log(`Payment Database Connected: ${paymentConn.host}`);
});

paymentConn.on("error", (err) => {
  console.error(`Database Connection Error: ${err.message}`);
});

const connectDB = async () => {
  try {
    await paymentConn.asPromise();
  } catch (error) {
    process.exit(1);
  }
};

export default connectDB;
