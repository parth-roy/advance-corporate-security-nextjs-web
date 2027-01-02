// tests/ka-regression/run.mjs
// Runnable wrapper: node tests/ka-regression/run.mjs
import path from "node:path";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url, {
  alias: {
    "@": path.resolve(process.cwd(), "src"),
  },
});

await jiti.import("./run-tests.ts");
