// Cache only encoded analysis data. No persistent entries, no estimates of JS object size.
export class ByteCache {
  constructor(limit = 64 * 1024 * 1024) {
    this.limit = limit;
    this.entries = new Map();
    this.bytes = 0;
  }
  get(key) {
    const entry = this.entries.get(key);
    if (entry) {
      this.entries.delete(key);
      this.entries.set(key, entry);
    }
    return entry;
  }
  set(key, buffer) {
    if (!(buffer instanceof ArrayBuffer)) throw new TypeError("需要 ArrayBuffer");
    const remove = (id) => {
      this.bytes -= this.entries.get(id).byteLength;
      this.entries.delete(id);
    };
    if (this.entries.has(key)) remove(key);
    if (buffer.byteLength > this.limit) return;
    while (this.bytes + buffer.byteLength > this.limit) remove(this.entries.keys().next().value);
    this.entries.set(key, buffer);
    this.bytes += buffer.byteLength;
  }
}

export function grade(n) {
  return n <= 32768 ? "常规" : n <= 65536 ? "关注" : "复核";
}

// Scan byte offsets directly. JSON.parse checks grammar, the scanner rejects duplicate decoded names.
export function measure(buffer) {
  const bytes = new Uint8Array(buffer),
    decoder = new TextDecoder("utf-8", { fatal: true });
  const doc = JSON.parse(decoder.decode(bytes));
  const shared = [],
    actions = [];
  let animFrom, animTo;
  let i = bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191 ? 3 : 0;
  function ws() {
    while (bytes[i] <= 32) i++;
  }
  function str() {
    if (bytes[i++] !== 34) throw Error("JSON 字符串边界错误");
    while (i < bytes.length) {
      const c = bytes[i++];
      if (c === 34) return;
      if (c === 92) i++;
    }
    throw Error("JSON 字符串未结束");
  }
  function value(level, fields) {
    ws();
    const c = bytes[i];
    if (c === 34) return str();
    if (c !== 123 && c !== 91) {
      while (i < bytes.length && bytes[i] > 32 && ![44, 93, 125].includes(bytes[i])) i++;
      return;
    }
    const object = c === 123,
      end = object ? 125 : 93,
      keys = new Set();
    i++;
    ws();
    while (i < bytes.length && bytes[i] !== end) {
      const start = i;
      let name;
      if (object) {
        str();
        name = JSON.parse(decoder.decode(bytes.subarray(start, i)));
        if (keys.has(name)) throw Error("JSON 存在重复键：" + name);
        keys.add(name);
        ws();
        i++;
        ws();
      }
      const from = i,
        parts = level === "actions" ? [] : null;
      value(level === "root" && name === "animations" ? "actions" : parts ? "fields" : null, parts);
      const size = i - start;
      if (level === "root" && name === "animations") {
        animFrom = from;
        animTo = i;
      }
      if (level === "root" && name !== "animations") shared.push({ name, size });
      if (level === "fields") fields.push({ name, size });
      if (parts) {
        for (const field of parts) field.keys = countKeys(doc.animations[name][field.name]);
        for (const field of ["bones", "slots", "deform"])
          if (!parts.some((f) => f.name === field)) parts.push({ name: field, size: 0, keys: 0 });
        parts.push({ name: "动作名与结构开销", size: size - sum(parts), keys: 0, overhead: true });
        actions.push({ name, size, from, to: i, fields: parts });
      }
      ws();
      if (bytes[i] === 44) {
        i++;
        ws();
      }
    }
    if (bytes[i++] !== end) throw Error("JSON 结构边界错误");
  }
  function countKeys(v) {
    if (Array.isArray(v)) return v.filter((k) => k && typeof k === "object" && !Array.isArray(k)).length;
    return v && typeof v === "object" ? Object.values(v).reduce((n, k) => n + countKeys(k), 0) : 0;
  }
  function sum(items) {
    return items.reduce((n, f) => n + f.size, 0);
  }
  if (!doc?.animations || typeof doc.animations !== "object" || Array.isArray(doc.animations))
    throw Error("缺少动作对象");
  value("root");
  ws();
  const total = bytes.length,
    motion = sum(actions),
    common = sum(shared),
    overhead = total - motion - common;
  if (i !== total || overhead < 0 || actions.length !== Object.keys(doc.animations).length)
    throw Error("JSON 字节统计无法对齐");
  return { actions, shared, animFrom, animTo, total, motion, common, overhead };
}
