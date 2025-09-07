import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * Stub for confirming a payment using the Dev Portal Transaction API.
 * In production, call World API: GET /api/v2/minikit/transaction/{transaction_id}
 * to verify status, then mark your reference as 'paid' in DB.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { transaction_id, reference } = req.body || {};
  // TODO: fetch Dev Portal API with WORLD_API_KEY and validate the transaction
  // After success, update DB: purchases.set(reference, { status: 'paid', tx: transaction_id })
  return res.status(200).json({ ok: true });
}
