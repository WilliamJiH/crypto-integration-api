// Minimal .env loader (no extra dependency).
// Reads KEY=VALUE pairs from the project root .env, without overriding
// variables that are already set in the environment. Never throws.
const fs = require("fs");
const path = require("path");

try {
  const envPath = path.resolve(__dirname, "..", ".env");
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (!match) continue;
      const key = match[1];
      let value = (match[2] || "").trim();
      const quoted = /^(['"])([\s\S]*)\1$/.exec(value);
      if (quoted) value = quoted[2];
      if (process.env[key] === undefined) process.env[key] = value;
    }
  }
} catch (error) {
  console.warn("Could not load .env file:", error.message);
}
