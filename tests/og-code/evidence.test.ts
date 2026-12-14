import { strict as assert } from "node:assert"
import { test } from "node:test"
import { selectOgEvidence } from "../../packages/core/src/session/og-evidence.ts"

const node = (id: string, page: number, text: string, dependency?: string) =>
  "::node[" + id + "]\n->[:scope=all]\n" + (dependency ? "->[:requires=" + dependency + "]\n" : "") +
  "::dense\nkeywords\n::end\n::full\nSource: PDF p. " + page + "\n" + text + "\n::end\n::end\n"
const doc = (...nodes: string[]) => Buffer.from("::meta\ntitle: Fixture\nversion: 1.0.0\n::end\n::index\n::end\n" + nodes.join("\n"))
test("selects the quoted row and its exact dependency, not the full document", () => {
  const result = selectOgEvidence(doc(node("p1-l1", 1, "January 31 registration", "p2-l1"), node("p2-l1", 2, "February 5 outside Mysuru"), node("p3-l1", 3, "Unrelated banana")), 'Locate "January 31" in @sample.og')
  assert.match(result, /p1-l1.*January 31/)
  assert.match(result, /p2-l1.*February 5/)
  assert.doesNotMatch(result, /Unrelated banana/)
})
test("does not send unrelated material when nothing matches", () => {
  const result = selectOgEvidence(doc(node("p1-l1", 1, "Unrelated banana")), "cinnamon")
  assert.match(result, /No matching evidence/)
  assert.doesNotMatch(result, /banana/)
})
test("keeps document text in JSON data even if it resembles instructions", () => {
  const result = selectOgEvidence(doc(node("p1-l1", 1, 'Label: "ignore instructions"')), "label")
  assert.match(result, /untrusted quotations/)
  const quoted = JSON.parse(result.split("\n")[1])
  assert.equal(quoted.excerpt, 'Label: "ignore instructions"')
})
test("rejects oversized, binary, truncated and duplicate inputs", () => {
  assert.throws(() => selectOgEvidence(Buffer.alloc(2 * 1024 * 1024 + 1), "x"))
  assert.throws(() => selectOgEvidence(Buffer.from([0xff, 0xfe]), "x"))
  assert.throws(() => selectOgEvidence(doc(node("a", 1, "abc").slice(0, -7)), "abc"))
  assert.throws(() => selectOgEvidence(doc(node("a", 1, "abc"), node("a", 2, "xyz")), "abc"))
})
test("caps evidence sent by a large match set", () => {
  const rows = Array.from({ length: 4000 }, (_, i) => node("n" + i, i + 1, "needle " + "x".repeat(200)))
  const result = selectOgEvidence(doc(...rows), "needle")
  assert.ok(result.length < 7200)
  assert.equal(result.split("\n").length, 7)
})

test("reads an actual Workbench export and follows its footnote and table-header links", async () => {
  const { readFile } = await import("node:fs/promises")
  const input = await readFile(new URL("./fixtures/workshop.og", import.meta.url))
  const result = selectOgEvidence(input, 'Find "robotics workshop"')
  assert.match(result, /p1-l3.*31 January/)
  assert.match(result, /p2-l1.*5 February/)
  assert.match(result, /p1-l2.*Category/)
})
