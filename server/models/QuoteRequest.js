import mongoose from "mongoose";

const quoteItemSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    description: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
  },
  { _id: false } // line items don't need their own DB id
);

const quoteRequestSchema = new mongoose.Schema(
  {
    // Human-readable RFQ number shown to customer, e.g. "VS-RFQ-2026-483921"
    rfqNumber: {
      type: String,
      required: true,
      unique: true,
    },
    companyName: { type: String, required: true, trim: true },
    contactName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    sector: { type: String, required: true },
    division: { type: String, required: true },
    neededBy: { type: String, required: true },
    deliveryAddress: { type: String, required: true },
    additionalDetails: { type: String, default: "" },
    items: { type: [quoteItemSchema], default: [] },
    status: {
      type: String,
      enum: ["Under Review", "Sourcing Active", "Quotation Sent"],
      default: "Under Review",
    },
  },
  { timestamps: true }
);

export default mongoose.model("QuoteRequest", quoteRequestSchema);
