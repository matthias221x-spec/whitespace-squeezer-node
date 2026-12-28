// Whitespace Squeezer: collapse every run of spaces and tabs to one
// space, trim each line, and keep the line structure exactly as it
// was. Only the space (0x20) and the tab (0x09) are blanks and only
// the LF (0x0A) ends a line; every other byte -- vertical tabs, form
// feeds, no-break spaces, Unicode spaces, byte-order marks, the bytes
// of multi-byte UTF-8 characters -- is ordinary text and is copied
// unchanged. That is why this works on the raw bytes of a Buffer and
// never decodes the text: no byte of a UTF-8 character is 0x09, 0x0A
// or 0x20, so byte-wise squeezing is exactly character-wise.
//
// The grader starts this program with no argument: the input is the
// only file in /input/<id>.in and the answer goes to /output/<id>.out
// with the same id. An empty input still gets an empty answer file.
//
// One in-place pass: the write index never passes the read index, so
// the squeezed text is built in the same Buffer it was read into.
// `pendingSpace` remembers a blank run inside a line whose single
// space is owed only if another ordinary byte follows on that line;
// a run at a line's start or end, or a line of blanks alone, owes
// nothing. The pass is linear however long a run is.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir)[0];
const data = readFileSync(join(inputDir, inputName));

const SPACE = 0x20;
const TAB = 0x09;
const LF = 0x0a;

let write = 0;
let atLineStart = true;
let pendingSpace = false;

// Most bytes are ordinary text, so they take the first branch: every
// byte above the space is ordinary (letters, digits, punctuation and
// every byte of a multi-byte UTF-8 character), and so is every byte
// below the tab and between the LF and the space (the other control
// characters) -- only the space, the tab and the LF are special.
const length = data.length;
for (let read = 0; read < length; read++) {
  const byte = data[read];
  if (byte > SPACE) {
    if (pendingSpace) {
      data[write++] = SPACE;
      pendingSpace = false;
    }
    data[write++] = byte;
    atLineStart = false;
  } else if (byte === SPACE || byte === TAB) {
    if (!atLineStart) pendingSpace = true;
  } else if (byte === LF) {
    pendingSpace = false;
    data[write++] = LF;
    atLineStart = true;
  } else {
    if (pendingSpace) {
      data[write++] = SPACE;
      pendingSpace = false;
    }
    data[write++] = byte;
    atLineStart = false;
  }
}

const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDir, outputName), data.subarray(0, write));
