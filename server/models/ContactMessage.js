import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema(
  {
    // Human-readable ticket id shown to the customer, e.g. "TKT-4821-2026"
    ticketId: {
      type: String,
      required: true,
      unique: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "N/A", trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["Received", "Assigned", "Processing"],
      default: "Received",
    },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

export default mongoose.model("ContactMessage", contactMessageSchema);
