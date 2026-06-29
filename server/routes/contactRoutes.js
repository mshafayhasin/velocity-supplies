import express from "express";
import {
  createContactMessage,
  listContactMessages,
  updateContactStatus,
} from "../controllers/contactController.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/", createContactMessage); // public: submit a new ticket
router.get("/", requireAdminKey, listContactMessages); // admin: view all tickets
router.patch("/:id/status", requireAdminKey, updateContactStatus); // admin: update ticket status

export default router;
