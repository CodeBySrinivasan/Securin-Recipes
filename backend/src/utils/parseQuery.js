// Parses strings like '>=400', '<=120', '=300' into { op: '$gte', value: 400 }
export function parseOpNumber(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const m = raw.trim().match(/^\s*(<=|>=|=|<|>)\s*(-?\d+(?:\.\d+)?)\s*$/);
  if (!m) return null;
  const [, op, num] = m;
  const value = parseFloat(num);
  const map = { '<=': '$lte', '>=': '$gte', '<': '$lt', '>': '$gt', '=': '$eq' };
  return { [map[op]]: value };
}
