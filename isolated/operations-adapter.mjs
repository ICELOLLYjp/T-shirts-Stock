// Isolation-only facade for existing operations. Not imported by index.html.
// The caller must supply the shared server client; never accept a Firestore DB.
export function createTshirtOperations(client) {
  const submit = (action, sourceId, revision, lines = []) => client.submit({ action, sourceId, expected: { tshirt: revision }, lines });
  return Object.freeze({
    manual: (sourceId, revision, sku, expectedQuantity, quantity) => submit('manual', sourceId, revision, [{ stock: 'tshirt', sku, expectedQuantity, quantity }]),
    count: (sourceId, revision, lines) => submit('count', sourceId, revision, lines.map(l => ({ ...l, stock: 'tshirt' }))),
    completeProductionTask: (taskId, revision) => submit('production', taskId, revision),
    receiveSelectedBodyOrders: (receiptId, revision, lines) => submit('receipt', receiptId, revision, lines),
    pending: client.pending, lookup: client.lookup, retry: client.retry
  });
}
