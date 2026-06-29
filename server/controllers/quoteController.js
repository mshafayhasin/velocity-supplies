import QuoteRequest from "../models/QuoteRequest.js";
import { sendNotificationEmail } from "../config/email.js";

function generateRfqNumber() {
  const random = Math.floor(100000 + Math.random() * 900000);
  const year = new Date().getFullYear();
  return `VS-RFQ-${year}-${random}`;
}

// POST /api/rfq  -> create a new RFQ / quote request (public)
export async function createQuoteRequest(req, res, next) {
  try {
    const {
      companyName,
      contactName,
      email,
      phone,
      sector,
      division,
      neededBy,
      deliveryAddress,
      additionalDetails,
      items,
    } = req.body;

    if (
      !companyName?.trim() ||
      !contactName?.trim() ||
      !email?.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        error:
          "Company name, contact name, email, and at least one line item are required.",
      });
    }

    const rfq = await QuoteRequest.create({
      rfqNumber: generateRfqNumber(),
      companyName,
      contactName,
      email,
      phone,
      sector,
      division,
      neededBy,
      deliveryAddress,
      additionalDetails,
      items,
      status: "Under Review",
    });

    const itemsHtml = rfq.items
      .map((i) => `<li>${i.description} — ${i.quantity} ${i.unit}</li>`)
      .join("");

    sendNotificationEmail({
      subject: `New RFQ Submitted: ${rfq.rfqNumber}`,
      html: `
        <h2>New Procurement RFQ</h2>
        <p><strong>RFQ Number:</strong> ${rfq.rfqNumber}</p>
        <p><strong>Company:</strong> ${rfq.companyName}</p>
        <p><strong>Contact:</strong> ${rfq.contactName}</p>
        <p><strong>Email:</strong> ${rfq.email}</p>
        <p><strong>Phone:</strong> ${rfq.phone || "N/A"}</p>
        <p><strong>Sector:</strong> ${rfq.sector}</p>
        <p><strong>Division:</strong> ${rfq.division}</p>
        <p><strong>Needed By:</strong> ${rfq.neededBy}</p>
        <p><strong>Delivery Address:</strong> ${rfq.deliveryAddress}</p>
        <p><strong>Notes:</strong> ${rfq.additionalDetails || "—"}</p>
        <p><strong>Line Items:</strong></p>
        <ul>${itemsHtml}</ul>
      `,
    });

    res.status(201).json(rfq);
  } catch (err) {
    next(err);
  }
}

// GET /api/rfq  -> list all RFQs (admin only)
export async function listQuoteRequests(req, res, next) {
  try {
    const rfqs = await QuoteRequest.find().sort({ createdAt: -1 });
    res.json(rfqs);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/rfq/:id/status -> update RFQ status (admin only)
export async function updateQuoteStatus(req, res, next) {
  try {
    const { status } = req.body;
    const allowed = ["Under Review", "Sourcing Active", "Quotation Sent"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${allowed.join(", ")}` });
    }

    const updated = await QuoteRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "RFQ not found." });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
}
