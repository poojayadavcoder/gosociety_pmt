import mongoose from "mongoose";
import { paymentConn } from "../config/db.js";
import { randomUUID } from "crypto";

const transactionSchema = new mongoose.Schema({
  _id: {
    type: String,
    default: () => `uuid_txn_${randomUUID()}`
  },
  societyId: {
    type: String,
    required: true,
    trim: true
  },
  rechargeId: {
    type: String,
    default: null
  },
  referenceId: {
    type: String,
    default: null,
    trim: true
  },
  type: {
    type: String,
    enum: ["debit", "credit", "fee", "refund", "chargeback"],
    required: true
  },
  direction: {
    type: String,
    enum: ["inbound", "outbound"],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: "INR",
    trim: true
  },
  netAmount: {
    type: Number,
    required: true
  },
  paymentMode: {
    type: String,
    enum: ["wallet", "upi", "card", "provider", "manual"],
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "settled", "failed", "refunded"],
    default: "pending"
  },
  initiatedAt: {
    type: Date,
    default: null
  },
  settledAt: {
    type: Date,
    default: null
  },
  createdBy: {
    id: { type: String, default: null },
    type: { type: String, enum: ["user", "system", "provider"], default: "system" }
  }
}, { 
  timestamps: true,
  versionKey: false 
});

const Transaction = paymentConn.model("Transaction", transactionSchema, "transactions");

export default Transaction;
