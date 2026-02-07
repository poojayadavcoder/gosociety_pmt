import express from "express";
import billsRoutes from "./routes/bills.routes.js";
import authMiddleware from "./middleware/auth.middleware.js";

const app = express();

app.use(express.json());

app.use("/bills", authMiddleware, billsRoutes);

app.get("/", (req, res) => {
  res.send("GoSociety Payment Service Running");
});

export default app;

