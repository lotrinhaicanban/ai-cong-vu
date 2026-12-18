# WEB-016B — QA / cổng nghiệm thu

## Kết quả mới (18/12/2026; thiết kế, không runtime mới)
| Kiểm | Kết quả |
|---|---|
| GitHub metadata | 47 PR #1–47, 25 Draft PR nối liên tiếp chưa merge |
| Git tree | 1.067 vs 325 production; 87/88 web nguyên byte, guard only |
| Đối chiếu local | 442 Git blobs exact; 88/88 website, 10 registry/9 engine Git pin |
| Registry route SHA | 30 route kiểm engine và fixture, 6 alias chưa nối |
| Node source snapshot verify + check | 29 pinned nguồn, 8 lessons, 8 exercises, 8 synthetic datasets, 5 quickstart |
| Source coverage | 40 bước theo 5/bài, 30 UD, 29 form, Premium archive nguyên byte (16 slide theo source), 13 toolkit SHA exact |
| Design plan validation | 10 Skill/36 route/5 recipe/8 bài/30 UD; 14 mutation bị chặn |
| MVP Python unit kế thừa | 77/77 mới chạy |
| JS contract | 30 Python→JS envelopes, 14 negative/review + record |
| JS UI mock | 10 nhóm, 36 task/5 recipe, revoke/lock/request/result/review |
| Browser parity / actual web UI / build | NOT RUN; chưa có code browser mới, không chạy build/Playwright, không kiểm HTTP 404 mới |
| Office / semantic / native | Không rerun Office full hoặc native trong 016B; reference 016A/015E QA giữ nguyên |
| UAT / AI / API | NOT RUN / 0 request / 0 USD |

Script verify plan: python -B development/online-first/validate_plan.py ở repo checkout đủ. Plan JSON design-only, không được import từ public website. Kết quả mutation gồm: bật release/API/install, sai pin, bật SK04 hoặc phân phối candidate, alias bypass, enable task, đổi edge, bỏ check, bypass B04/UD04, sửa history/debt. Đã chạy contract/UI mock và 77 tests từ local verified tree; không coi Node mock là browser thật. Không sinh bằng chứng UAT.
   
## Gate cho C–E (trước công bố)
- Source: 29 source, 13 toolkit, 16 slide archive, 8 bài 40 bước 30 UD 29 form; link đúng, giữ B04/UD04 và production 404 khi được phép kiểm. Candidate UI flag không protection; build scan và asset allowlist.
- Parity: exact canonical reference input, normalized typed semantic object theo schema version và expected result không ship; default + biên scalar, invalid input, null/0/case/date/condition/source locator; no inference on missing. 3 tasks C, 27 D, ledger/candidate version map.
- Browser: 390/768/1440, keyboard/light/dark, mobile reading/tabs/no overflow, storage unavailable, secure crypto unavailable, abort/timer/stale run, worker messages, network intercept no API/no input exfil; no prompt required for deterministic tasks. Lint/typecheck/build/Playwright thực, không pass if unavailable.
- Security: scope-gate before compute, revoke, no actual data, private content not public, route/query/worker/import/export/zip scanners block SK04. Preserve legacy disabled aliases. Pending human and raw evidence outside Git/public.
- Office: format-native parse/render & roundtrip, source ledger; no auto download without action, no formulas/active XML/links/DTD, no fake PDF. Client PDF not same DOCX render unless proved.
- UAT: after E one meeting path, 3 reviews, output and respondent feedback; no mandatory AI re-run at scale. Risk-driven AI Free only separate approval and rubric.
   
G01 TECHNICAL_OK_SCOPE; G02/G04 PARTIAL_OFFLINE; G03, G06, G07 NOT_GRANTED; G05 NOT_RUN. Giữ 7/44, 5/36, 39 NEED REVIEW; 384/180/360 NOT RUN, DEBT-SK03-001, DEBT-SK05-001, SK04 FIX03 NOT RUN, T13 0/3, T11 0/3 khóa. Không legal verification mới, không phát hành.
