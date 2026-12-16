// Confirms a shop pre-order after Ziina sends the buyer back (shop-thanks.html?o=<ref>&pi=<payment id>).
const { connectLambda } = require('@netlify/blobs');
const { confirm } = require('../lib/shop');
exports.handler = async (event) => {
  connectLambda(event);
  const q = event.queryStringParameters || {};
  let out = { paid: false };
  try { out = await confirm(String(q.o || ''), String(q.pi || '')); } catch (e) { out = { paid: false, error: 'retry' }; }
  return { statusCode: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(out) };
};
