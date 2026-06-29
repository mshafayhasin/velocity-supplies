import express from "express";
import {
  createQuoteRequest,
  listQuoteRequests,
  updateQuoteStatus,
} from "../controllers/quoteController.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/", createQuoteRequest); // public: submit a new RFQ
router.get("/", requireAdminKey, listQuoteRequests); // admin: view all RFQs
router.patch("/:id/status", requireAdminKey, updateQuoteStatus); // admin: update RFQ status

export default router;
