import assert from "node:assert/strict";
import test from "node:test";
import { locateReview } from "../plugins/rstack/scripts/review-locations.mjs";

test("anchors use the new path and right-side context or additions in each hunk", () => {
  const files = [[{ filename: "new.js", previous_filename: "old.js", status: "renamed",
    patch: "@@ -3,2 +3,2 @@\n line\n-old\n+new\n\\ No newline at end of file\n@@ -9 +11,0 @@\n-gone\n@@ -20 +22 @@\n-old\n+new" },
    { filename: "picture", status: "modified" }, { filename: "gone", status: "removed", patch: "@@ -0,0 +1 @@\n+x" }]];
  const locations = [["new.js", 3], ["new.js", 4], ["new.js", 22], ["new.js", 5], ["new.js", 11], ["old.js", 4], ["picture", 1], ["gone", 1]];
  const inlineComments = locations.map(([path, line]) => ({ path, line, body: "finding" }));
  const result = locateReview({ inlineComments, replies: [] }, files, []);
  assert.deepEqual(result.inlineComments.map(item => [item.path, item.line]), locations.slice(0, 3));
  assert.equal(result.unplaced.length, 5);
});

test("only existing top-level review comments can receive a reply", () => {
  const replies = [12, 13, 14].map(commentId => ({ commentId, body: "reply" }));
  const result = locateReview({ replies, inlineComments: [] }, [], [[{ id: 12 }, { id: 13, in_reply_to_id: 12 }]]);
  assert.deepEqual(result.replies, [{ commentId: "12", body: "reply" }]);
  assert.equal(result.unplaced.length, 2);
});
