// Proud orange tabby, toppled flowerpot, leaf on forehead.
// Sixteen compositions were written and compared this round.
// The chosen image is wordless: smug cat, obvious mess, clean staging.
// Edit alpha this session: hook kept, staging tightened.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), "/output/entry.png");
// Edit beta this session: final image locked, 1024x1024, 178781 bytes, cap 1048576.
