// Prepare read-only review output from the files and review comments of the same PR.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

function rightSideLines(patch) {
  const lines = new Set();
  let next = 0;
  let remaining = 0;
  for (const row of (patch ?? "").split("\n")) {
    const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/.exec(row);
    if (hunk) {
      next = Number(hunk[1]);
      remaining = Number(hunk[2] ?? 1);
    } else if (remaining > 0 && (row.startsWith(" ") || row.startsWith("+"))) {
      lines.add(next++);
      remaining--;
    }
  }
  return lines;
}

export function locateReview(draft, files, comments) {
  if (!Array.isArray(draft.inlineComments) || !Array.isArray(draft.replies)) {
    throw new TypeError("expected inlineComments and replies arrays");
  }
  const locations = new Map(files.flat().filter(file => file.status !== "removed")
    .map(file => [file.filename, rightSideLines(file.patch)]));
  const threads = new Set(comments.flat().filter(comment => !comment.in_reply_to_id)
    .map(comment => String(comment.id)));
  const result = { inlineComments: [], replies: [], unplaced: [] };
  for (const comment of draft.inlineComments) {
    if (locations.get(comment.path)?.has(comment.line) && typeof comment.body === "string" && comment.body.trim()) {
      result.inlineComments.push({ path: comment.path, line: comment.line, side: "RIGHT", body: comment.body });
    } else {
      result.unplaced.push({ reason: "missing body or line outside the right-side diff", comment });
    }
  }
  for (const reply of draft.replies) {
    if (threads.has(String(reply.commentId)) && typeof reply.body === "string" && reply.body.trim()) {
      result.replies.push({ commentId: String(reply.commentId), body: reply.body });
    } else {
      result.unplaced.push({ reason: "missing body or unknown top-level review comment", comment: reply });
    }
  }
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [files, comments] = process.argv.slice(2);
  if (!files || !comments) throw new Error("usage: review-locations.mjs files.json review-comments.json < draft.json");
  const json = source => JSON.parse(readFileSync(source, "utf8"));
  console.log(JSON.stringify(locateReview(json(0), json(files), json(comments)), null, 2));
}
