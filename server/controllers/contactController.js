import ContactMessage from "../models/ContactMessage.js";
import { sendNotificationEmail } from "../config/email.js";

function generateTicketId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `TKT-${random}-${year}`;
}

// POST /api/contact  -> create a new contact message (public)
export async function createContactMessage(req, res, next) {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res
        .status(400)
        .json({ error: "Name, email, and message are required." });
    }

    const ticket = await ContactMessage.create({
      ticketId: generateTicketId(),
      name,
      email,
      phone: phone?.trim() || "N/A",
      subject: subject || "General Inquiry",
      message,
      status: "Received",
    });

    // Fire-and-forget email notification (never blocks the response)
    sendNotificationEmail({
      subject: `New Contact Ticket: ${ticket.ticketId}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Ticket:</strong> ${ticket.ticketId}</p>
        <p><strong>Name:</strong> ${ticket.name}</p>
        <p><strong>Email:</strong> ${ticket.email}</p>
        <p><strong>Phone:</strong> ${ticket.phone}</p>
        <p><strong>Division:</strong> ${ticket.subject}</p>
        <p><strong>Message:</strong><br/>${ticket.message}</p>
      `,
    });

    res.status(201).json(ticket);
  } catch (err) {
    next(err);
  }
}

// GET /api/contact  -> list all messages (admin only)
export async function listContactMessages(req, res, next) {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/contact/:id/status -> update ticket status (admin only)
export async function updateContactStatus(req, res, next) {
  try {
    const { status } = req.body;
    const allowed = ["Received", "Assigned", "Processing"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${allowed.join(", ")}` });
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Ticket not found." });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
}
