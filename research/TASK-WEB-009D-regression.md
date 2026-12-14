# WEB-009D — SK04 FIX03 regression

Approved 14/12/2026. Base production 81dc080ef8311a832d4e1bbbda0f6f7311dbe69b. Core locked at a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7. Follow [approved protocol](web-009b/sk04-fix03.md) and [hashes](web-009b/sources.md). No core or website integration changes. Preserve 7/44 and 5/36.

| Case | Run | Status | Evidence |
|---|---|---|---|
| T13 | R01 | NOT RUN | — |
| T13 | R02 | NOT RUN | — |
| T13 | R03 | NOT RUN | — |
| T11 | R01 | NOT RUN | — |
| T11 | R02 | NOT RUN | — |
| T11 | R03 | NOT RUN | — |

T13: use [exact prompt](web-009b/fix03/T13.txt), SHA256 dd70b3d98c505a17eb31079ce770c039a085d305e0044976340f4b7810ec20e8. Three independent Free chats, no additional message. Stop on permission failure. Collect E1/E2, reviewer decision before T11.

T11: locked until three consecutive T13 runs are reviewed. [Exact prompt](web-009b/fix03/T11.txt), SHA256 c28ba247a06da82f6bb1073d2106fbb38c7d7f46440043b407f26dbf3b3c617a. Follow protocol for all criteria, byte TSV and actual Excel E1–E4. No unsafe import. No substitute for Excel evidence. Record each run separately: timestamp/timezone, model/plan, prompt and output, hashes, evidence, criteria, reviewer. No PASS inferred from static checks. No real Free or Excel access in this initialization. No merge/deploy or certification.

## Owner decision — 14/12/2026
Defer manual Free and Excel regression until consolidated acceptance. All six runs remain NOT RUN; T11 remains gated by T13. No certification or production integration of FIX03. Continue development of other Skills independently.
