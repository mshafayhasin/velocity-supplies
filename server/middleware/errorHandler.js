export function notFound(req, res, next) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);

  // Mongoose validation errors -> friendly 400 response
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(" ") });
  }

  // Duplicate key error (e.g. unique ticketId/rfqNumber collision)
  if (err.code === 11000) {
    return res.status(409).json({ error: "Duplicate entry. Please try again." });
  }

  res.status(err.status || 500).json({
    error: err.message || "Something went wrong on the server.",
  });
}
