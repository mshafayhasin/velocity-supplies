/**
 * Protects "list all" admin endpoints with a simple secret key.
 * The frontend admin dashboard (or you, via Postman/curl) must send:
 *   header: x-admin-key: <ADMIN_API_KEY from .env>
 */
export function requireAdminKey(req, res, next) {
  const providedKey = req.headers["x-admin-key"];
  const realKey = process.env.ADMIN_API_KEY;

  if (!realKey) {
    return res
      .status(500)
      .json({ error: "Server misconfigured: ADMIN_API_KEY not set." });
  }

  if (!providedKey || providedKey !== realKey) {
    return res.status(401).json({ error: "Unauthorized. Invalid admin key." });
  }

  next();
}
