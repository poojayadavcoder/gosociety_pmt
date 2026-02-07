import mongoose from "mongoose";
import { paymentConn } from "../config/db.js";
import { randomUUID } from "crypto";

const meterRechargeSchema = new mongoose.Schema({
  _id: {
    type: String,
    default: () => `uuid_recharge_${randomUUID()}`
  },
  societyId: {
    type: String,
    required: true,
    trim: true
  },
  userId: {
    type: String,
    required: true,
    trim: true
  },
  meterId: {
    type: String,
    required: true,
    trim: true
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
  status: {
    type: String,
    enum: ["pending", "initiated", "success", "failed", "cancelled"],
    default: "pending"
  },
  paymentMethod: {
    type: String,
    enum: ["wallet", "upi", "card", "manual", "providerCredit"],
    required: true
  },
  providerId: {
    type: String,
    default: null
  },
  providerRequestId: {
    type: String,
    default: null
  },
  providerResponse: {
    statusCode: { type: String, default: null },
    body: { type: mongoose.Schema.Types.Mixed, default: {} },
    receivedAt: { type: Date, default: null }
  },
  transactionId: {
    type: String,
    default: null
  },
  initiatedAt: {
    type: Date,
    default: null
  },
  completedAt: {
    type: Date,
    default: null
  }
}, { 
  timestamps: true,
  versionKey: false 
});

const MeterRecharge = paymentConn.model("MeterRecharge", meterRechargeSchema, "meterRecharges");

export default MeterRecharge;
