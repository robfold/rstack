# Paperclip interaction contract

Paperclip is a work board whose issues can be assigned to AI employees as well as people. This contract is for a host that keeps its tasks there. It is an agent-operated integration through whatever the host supplies — usually a gateway command or script in front of the board's API — not an installed service. Gateway names and job formats differ by host, so read the host's own instructions for the write path and enumerate the operations it actually offers before planning around one.

What the host offers decides how much of this contract you can honour. Enumerate first, then choose the path, then say in the checkpoint which operations you had.

1. Read which board the work belongs to before anything else. A Paperclip instance holds several companies, each with its own issue prefix, and a host often uses the company as the boundary between kinds of work. The host's rules decide the company; an issue ID you were handed decides it for that issue. Do not write to a company the host's rules do not name for this work.
2. Locate the existing issue, its comments, and any Big and Minis before creating records. Search by the stable spec marker and by the host's dedup key when it has one, not by title alone. A request is often the next step of a card that already exists.
3. Store the Big in the issue's document when the host can write documents, otherwise in the parent issue body. Store a Mini in its task issue body. For a single-task trial, use separate Big/Mini sections in the same issue. Keep local IDs and the resulting board IDs mapped in checkpoints.
4. A document is revisioned. Read the latest revision immediately before writing and build your edit on that body; an update built on an older body with the newest revision ID silently discards what others wrote in between. A body replace on an issue has the same hazard. Preserve unrelated content.
5. Put material questions where they can be answered and tracked: a comment on the issue when the host can write comments. Record the responder and the decision. Without comment writing, keep questions and answers in the Big's interview table and say so.
6. **Assignment is execution.** Assigning an issue to an AI employee wakes that employee and it starts working. Create records unassigned, in the backlog, unless the user named the assignee for this work. Splitting a Big into Mini issues does not authorize assigning them.
7. Create only the authorized scope. When the gateway has a dry run, use it first and read its duplicate check. After each write, read back the ID, body, labels, assignee, and status as relevant. If a write times out, read the destination before retrying — the board may already hold it.
8. Use the projects, labels, and statuses the board actually has. Do not invent one, and do not equate an agent session ending with a completed issue.
9. Record failed or incomplete synchronization explicitly. Keep a local checkpoint until the board's state is verified.

A host gateway may refuse some content or some operations: personal data, secrets, attachments, assignment, a company other than the one it serves. Those constraints are the host's; satisfy them and record in the checkpoint that you did. A refusal the work cannot live with is a blocker to report, not a reason to call the board's API directly.
