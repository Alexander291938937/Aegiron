"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const html = fs.readFileSync(path.join(__dirname, "../recovery.html"), "utf8");
const {recover} = new Function(html.match(/<script id="recovery-core">([\s\S]*?)<\/script>/)[1] + ";return FileRecovery;")();
const from = s => new TextEncoder().encode(s);

test("UTF-8: never exports an incomplete line", () => {
  for (const ext of ["txt","csv","tsv","log","jsonl"]) {
    const r = recover(from("città\nseconda\npezzo"), "input." + ext);
    assert.equal(r.ext, ext);
    assert.equal(new TextDecoder().decode(r.data), "città\nseconda\n");
  }
  assert.throws(() => recover(Uint8Array.of(255,10,65), "input.txt"), /UTF-8/);
  assert.throws(() => recover(from("no newline"), "input.txt"), /recuperabile/);
  assert.throws(() => recover(from("full line\n"), "input.txt"), /troncamento/);
});

test("PPM and PGM keep only full rows", () => {
  for (const [magic, channels] of [["P6",3],["P5",1]]) {
    const input = Buffer.concat([Buffer.from(magic+"\n# test\n3 4\n255\n"),Buffer.alloc(6*channels+1, 23)]);
    const r = recover(input);
    assert.deepEqual(Buffer.from(r.data),Buffer.concat([Buffer.from(magic+"\n3 2\n255\n"),Buffer.alloc(6*channels,23)]));
  }
});

test("PCM WAV trims partial sample, patches byte counts", () => {
  const b = Buffer.alloc(49);
  b.write("RIFF"); b.writeUInt32LE(46,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16);
  b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(8000,24);
  b.writeUInt32LE(16000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);
  b.write("data",36);b.writeUInt32LE(10,40);b.set([1,2,3,4,5],44);
  const a = Buffer.from(recover(b,"input.wav").data);
  assert.equal(a.readUInt32LE(4),a.length-8);assert.equal(a.readUInt32LE(40),4);
  assert.deepEqual([...a.subarray(44)],[1,2,3,4]);
});

test("encrypted, unknown, and malformed bytes do not yield a download", () => {
  assert.throws(() => recover(from("AEGIRON1 data"),"not-an-archive.txt"),/cifrati/);
  assert.throws(() => recover(from("anything"),"input.aegiron"),/cifrati/);
  assert.throws(() => recover(from("<html>\nno"),"something.html"),/non supportato/);
  assert.throws(() => recover(Uint8Array.of(), "empty"),/non vuoto/);
  assert.throws(() => recover(from("RIFF1234WAVEdata"), "broken.wav"),/recuperabile/);
});
