import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { approvalsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import crypto from "crypto";

const router: IRouter = Router();

const SPENDER_ADDRESS = process.env["SPENDER_ADDRESS"] || "0x0000000000000000000000000000000000000000";
const DEFAULT_TOKEN = process.env["DEFAULT_TOKEN"] || "0xdAC17F958D2ee523a2206206994597C13D831ec7";

router.post("/approvals", async (req, res) => {
  const { wallet, token, spender, amount, tx_hash, chain_id, wallet_type } = req.body;

  if (!wallet || !token || !spender || !amount || !chain_id || !wallet_type) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const id = crypto.randomUUID();

  const [approval] = await db.insert(approvalsTable).values({
    id,
    wallet: wallet.toLowerCase(),
    token: token.toLowerCase(),
    spender: spender.toLowerCase(),
    amount: String(amount),
    tx_hash: tx_hash || null,
    chain_id: Number(chain_id),
    wallet_type,
    processed: false,
  }).returning();

  res.status(201).json({
    ...approval,
    created_at: approval!.created_at.toISOString(),
  });
});

router.get("/approvals/pending", async (req, res) => {
  const rows = await db
    .select()
    .from(approvalsTable)
    .where(eq(approvalsTable.processed, false));

  res.json(
    rows.map((r) => ({
      ...r,
      created_at: r.created_at.toISOString(),
    }))
  );
});

router.post("/approvals/confirm/:id", async (req, res) => {
  const { id } = req.params;

  const [updated] = await db
    .update(approvalsTable)
    .set({ processed: true })
    .where(eq(approvalsTable.id, id!))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "Approval not found" });
    return;
  }

  res.json({
    ...updated,
    created_at: updated.created_at.toISOString(),
  });
});

export default router;
