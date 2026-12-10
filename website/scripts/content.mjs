import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { posix } from "node:path";
import {
  datasetUrl, excludedLinks, lessonSources, lessonUrl, published,
  skillParts, skillRoot, skillUrl, summaries,
} from "./public-sources.mjs";

const website = new URL("../", import.meta.url);
const repo = new URL("../", website);
const snapshotPath = new URL("content/snapshot.json", website);
const publicDir = new URL("public/materials/", website);
const digest = (body) => createHash("sha256").update(body).digest("hex");
const requireMatch = (value, pattern, source) => {
  const match = value.match(pattern);
  if (!match?.[1]?.trim()) throw new Error("Thiếu nội dung bắt buộc trong " + source + " (" + pattern + ")");
  return match[1].trim();
};
const normalize = (body) => body.replace(/\r\n/g, "\n").trimEnd() + "\n";

const sources = Object.fromEntries(await Promise.all(
  process.argv.includes("--sync")
    ? Object.keys(published).map(async (file) => [file, normalize(await readFile(new URL(file, repo), "utf8"))])
    : [],
));

function withoutSections(markdown, titles) {
  return markdown.split(/(?=^## )/m).filter((part) =>
    !titles.some((title) => part.startsWith("## " + title + "\n")),
  ).join("").trim();
}

function rewriteLinks(markdown, source) {
  // Blank lines terminate GFM tables before adjacent source prose.
  const ready = markdown.replace(/(^\|[^\n]*\|)\n(?=[^|\n])/gm, "$1\n\n");
  return ready.replace(/!?\[([^\]\n]+)\]\(([^)\s]+)\)/g, (match, label, target) => {
    if (match.startsWith("!")) throw new Error("Ảnh cần được duyệt: " + source);
    if (/^https:\/\//.test(target)) {
      new URL(target);
      return match;
    }
    const resolved = posix.normalize(posix.join(posix.dirname(source), target));
    if (excludedLinks.has(resolved)) return label;
    const route = published[resolved] ?? summaries[resolved];
    if (!route) throw new Error("Liên kết chưa được xử lý: " + source + " → " + target);
    return "[" + label + "](" + route + ")";
  });
}

function lessonPrompt(lesson, code) {
  if (code === "B01") return requireMatch(lesson, /^Prompt: “([^”]+)”/m, code);
  if (code === "B08") return requireMatch(lesson, /^## 4\. Ví dụ\n([^\n]+)/m, code);
  return requireMatch(lesson, /^Prompt mẫu:[ \t]*([\s\S]+?)(?=^Dán dữ liệu)/m, code);
}

function makeSnapshot() {
  const lessons = lessonSources.map(([folder, filename]) => {
    const source = "curriculum/" + folder + "/LESSON.md";
    const exerciseSource = "curriculum/" + folder + "/EXERCISE.md";
    const raw = sources[source];
    const title = requireMatch(raw, /^# B\d\d — (.+)$/m, source);
    const version = requireMatch(raw, /Phiên bản:? ([\d.]+)/, source);
    const duration = requireMatch(raw, /\| (\d+ phút)/, source);
    const code = folder.slice(0, 3);
    const data = sources["datasets/" + filename];
    if (!data.startsWith("DỮ LIỆU GIẢ LẬP")) throw new Error("Thiếu nhãn giả lập: " + filename);
    const studentLesson = withoutSections(raw, ["Ghi chú giảng viên"]);
    // Keep the source's teaching examples and omit the separate answer keys.
    const lesson = rewriteLinks(studentLesson.replace(/^# .+\n/, "").trim(), source);
    const exercise = rewriteLinks(withoutSections(sources[exerciseSource], ["Đáp án"])
      .replace(/^# .+\n/, "").trim(), exerciseSource);
    const objectives = requireMatch(lesson, /^## 1\. Mục tiêu\n([\s\S]+?)(?=^## )/m, source)
      .split(/Đầu vào:/)[0].replace(/^- /gm, "").trim().split("\n").filter(Boolean);
    return { code, title, version, duration, source, href: lessonUrl(folder), exercise,
      filename, dataset: datasetUrl(filename), lesson, objectives,
      prompt: lessonPrompt(lesson, code) + "\n\n" + data.trim() };
  });

  const files = Object.fromEntries(Object.keys(skillParts).map((part) => {
    const source = skillRoot + "/" + part;
    const raw = sources[source].replace(/^---\n[\s\S]*?\n---\n/, "");
    let markdown = raw.replace(/^# .+\n/, "");
    if (part === "quickstart.md") markdown = withoutSections(markdown, ["Codex/Claude"]);
    return [part, rewriteLinks(markdown.trim(), source)];
  }));
  const skillSource = sources[skillRoot + "/SKILL.md"];
  const skill = {
    title: requireMatch(skillSource, /^# SK01 — (.+)$/m, "SKILL.md"),
    version: requireMatch(skillSource, /^  version: "([^"]+)"/m, "SKILL.md"),
    status: requireMatch(skillSource, /^  status: "([^"]+)"/m, "SKILL.md"),
    href: skillUrl,
    files,
    instructions: requireMatch(files["quickstart.md"], /^## Hướng dẫn tự chứa\n([\s\S]+?)(?=^## Phiếu nhập)/m, "quickstart.md"),
  };

  return {
    schemaVersion: 1,
    provenance: Object.fromEntries(Object.keys(published).map((path) => [path, digest(sources[path])])),
    lessons,
    skill,
  };
}

if (process.argv.includes("--sync")) {
  const snapshot = makeSnapshot();
  await mkdir(new URL("content/", website), { recursive: true });
  await mkdir(publicDir, { recursive: true });
  await Promise.all(lessonSources.map(([, file]) => writeFile(new URL(file, publicDir), sources["datasets/" + file])));
  await writeFile(snapshotPath, JSON.stringify(snapshot, null, 2) + "\n");
}

const snapshot = JSON.parse(await readFile(snapshotPath, "utf8"));
const expected = Object.keys(published).sort().join("\n");
if (snapshot.schemaVersion !== 1 || Object.keys(snapshot.provenance).sort().join("\n") !== expected ||
    Object.values(snapshot.provenance).some((hash) => !/^[a-f0-9]{64}$/.test(hash))) {
  throw new Error("Snapshot không khớp danh sách nguồn công khai.");
}
if (snapshot.lessons.length !== lessonSources.length ||
    new Set(snapshot.lessons.map((lesson) => lesson.href)).size !== lessonSources.length ||
    Object.keys(snapshot.skill.files).sort().join("\n") !== Object.keys(skillParts).sort().join("\n") ||
    snapshot.skill.href !== skillUrl || snapshot.skill.status !== "draft") {
  throw new Error("Snapshot thiếu nội dung, sai trạng thái hoặc trùng slug.");
}

const allowedRoutes = new Set([...Object.values(published), ...Object.values(summaries)]);
for (const markdown of [
  ...snapshot.lessons.flatMap((lesson) => [lesson.lesson, lesson.exercise]),
  ...Object.values(snapshot.skill.files),
]) {
  if (!markdown.trim()) throw new Error("Snapshot có phần nội dung rỗng.");
  for (const [, target] of markdown.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (!allowedRoutes.has(target) && !/^https:\/\//.test(target)) throw new Error("Liên kết lỗi: " + target);
  }
}

const expectedFiles = lessonSources.map(([, file]) => file).sort().join("\n");
const publicEntries = await readdir(new URL("public/", website), { withFileTypes: true });
if (publicEntries.length !== 1 || publicEntries[0].name !== "materials" || !publicEntries[0].isDirectory() ||
    (await readdir(publicDir)).sort().join("\n") !== expectedFiles) {
  throw new Error("public/ có tệp thiếu hoặc ngoài danh sách.");
}
for (const [index, [folder, file]] of lessonSources.entries()) {
  const body = await readFile(new URL(file, publicDir), "utf8");
  const lesson = snapshot.lessons[index];
  if (digest(body) !== snapshot.provenance["datasets/" + file] || lesson.href !== lessonUrl(folder) ||
      lesson.dataset !== datasetUrl(file) || !lesson.prompt.endsWith(body.trim())) {
    throw new Error("Nội dung sai nguồn: " + file);
  }
}
console.log("Đã kiểm tra snapshot, 8 bài học, SK01 và 8 tệp dữ liệu giả lập.");
