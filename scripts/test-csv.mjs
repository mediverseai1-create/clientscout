import assert from "node:assert/strict";
import { parseCsv, toCsv } from "../lib/csv.ts";
assert.deepEqual(parseCsv('﻿Name,Notes\r\n"Lee, A","said ""yes""\nthen left"\r\n\r\n'), [{ name: "Lee, A", notes: 'said "yes"\nthen left' }]);
assert.equal(toCsv([{ a: "=1+1", b: 'x"y' }], ["a", "b"]), 'a,b\r\n"\'=1+1","x""y"');
console.log("CSV checks passed");
