---
"@omnidotdev/backfeed-app": patch
---

Plan limits and features are read correctly whatever form the billing service sends them in, so a plan limit of 0 is respected instead of falling back to the default.
