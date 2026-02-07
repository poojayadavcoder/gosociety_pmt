import express from "express";
import * as billsController from "../controllers/bills.controller.js";
// Note: We need auth middleware here as well, but for now we'll assume the request is authenticated 
// or implement a simple one if needed. Let's see if there is an existing one.

const router = express.Router();

router.get("/latest", billsController.getLatestBill);

export default router;
