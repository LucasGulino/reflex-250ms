import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * Stub for initiating a payment reference.
 * In production, create a unique `reference` (UUID v4), persist it (DB), and return it to the client.
 * Optionally include amount/currency and any metadata you want to reconcile later.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { amount, currency } = req.body || {};
  const reference = crypto.randomUUID();
  // TODO: persist to DB { reference, amount, currency, status: 'created', userId }
  return res.status(200).json({ reference });
}
