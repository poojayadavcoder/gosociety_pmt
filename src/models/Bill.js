import mongoose from "mongoose";
import { paymentConn } from "../config/db.js";

import { randomUUID } from "crypto";

const billSchema = new mongoose.Schema({
  _id: {
    type: String,
    default: () => `uuid_bill_${randomUUID()}`
  },
  userId: {
    type: String,
    required: true,
    index: true
  },
  societyId: {
    type: String,
    required: true,
    index: true
  },
  amount: {
    type: Number,
    required: true
  },
  billType: {
    type: String,
    enum: ["postpaid", "prepaid"],
    default: "postpaid"
  },
  dueDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ["unpaid", "paid", "partial"],
    default: "unpaid"
  },
  description: {
    type: String,
    trim: true
  }
}, { 
  timestamps: true,
  versionKey: false 
});

const Bill = paymentConn.model("Bill", billSchema, "bills");


export default Bill;
