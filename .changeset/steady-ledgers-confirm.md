---
'@legend-libs/transactional': patch
---

Publish events and queue messages as persistent with broker confirms, stop logging message content on retry exhaustion, emit audit.dead_letter only when a message is discarded, and add optional createdAt to auth.new_user.
