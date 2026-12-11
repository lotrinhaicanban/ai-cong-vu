import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync, lstatSync } from 'node:fs';
import { posix } from 'node:path';

const website = new URL('../', import.meta.url);
const content = new URL('content/', website);
const repository = new URL('../', website);
const manifest = JSON.parse(readFileSync(new URL('allowlist.json', content), 'utf8'));
const mode = process.argv[2] ?? '--check';
assert(['--check', '--sync', '--verify-sources'].includes(mode), 'Unknown content mode');

const gitBlob = (data) => createHash('sha1')
  .update('blob ' + Buffer.byteLength(data) + '\0')
  .update(data)
  .digest('hex');

function version(text) {
  const found = text.match(/(?:^Phiên bản:?\s*|^# .*?\bv)(\d+\.\d+(?:\.\d+)?)/m);
  assert(found, 'Missing source version');
  return found[1];
}

function readSource({ path, blob }) {
  const bytes = readFileSync(new URL(path, repository));
  // Git for Windows can convert tracked text to CRLF on checkout.
  const text = bytes.toString('utf8').replace(/\r\n/g, '\n');
  assert.equal(gitBlob(text), blob, 'Unreviewed source change: ' + path);
  return text;
}

function sections(markdown) {
  const parts = markdown.split(/(?=^## )/m);
  return new Map(parts.slice(1).map((part) => [part.split('\n', 1)[0].slice(3).trim(), part]));
}

function selectLesson(markdown) {
  const parts = sections(markdown);
  const header = markdown.split(/^## /m, 1)[0].replace(/^#.*\n/, '').trim();
  const publicParts = [...parts].filter(([title]) =>
    /^[1-5]\. |^Bài tập về nhà(?: |$)|^Tài liệu học viên$/.test(title));
  assert.equal(publicParts.filter(([title]) => /^[1-5]\. /.test(title)).length, 5, 'Missing lesson section');
  return [header, ...publicParts.map(([, part]) => part.trim())].join('\n\n');
}

function selectExercise(markdown) {
  const parts = sections(markdown);
  return ['Yêu cầu', 'Gợi ý'].map((heading) => {
    assert(parts.has(heading), 'Missing exercise section: ' + heading);
    return parts.get(heading).trim();
  }).join('\n\n');
}

function learnerLinks(markdown, source, data, exercise) {
  return markdown.replace(/!?\[([^\]\n]+)\]\(([^)\s]+)\)/g, (match, label, target) => {
    assert(!match.startsWith('!'), 'Unexpected image: ' + source);
    if (target.startsWith('https://')) return match;
    const path = posix.normalize(posix.join(posix.dirname(source), target));
    if (path === data) return '[' + label + '](#data)';
    if (path === exercise) return '[' + label + '](#exercise)';
    throw new Error('Unapproved link: ' + source + ' → ' + target);
  }).replace(/(^\|[^\n]*\|)\n(?=[^|\n])/gm, '$1\n\n');
}

function teachingPrompt(lesson, slug) {
  const pattern = slug.startsWith('b01-') ? /^Prompt: “([^”]+)”/m
    : slug.startsWith('b08-') ? /^## 4\. Ví dụ\n([^\n]+)/m
      : /^Prompt mẫu:[ \t]*([\s\S]+?)(?=^Dán dữ liệu)/m;
  const match = lesson.match(pattern);
  assert(match?.[1]?.trim(), 'Missing teaching prompt: ' + slug);
  return match[1].trim();
}

function snapshotLesson({ slug, sources }) {
  const [lesson, exercise, data] = sources;
  const raw = readSource(lesson);
  const work = readSource(exercise);
  return {
    slug,
    title: raw.split('\n', 1)[0].replace(/^# /, ''),
    version: version(raw),
    exerciseVersion: version(work),
    body: learnerLinks(selectLesson(raw), lesson.path, data.path, exercise.path),
    exercise: learnerLinks(selectExercise(work), exercise.path, data.path, exercise.path),
    prompt: teachingPrompt(raw, slug),
    data: readSource(data),
    sources,
  };
}

function snapshotSkill({ slug, source }) {
  const prompt = readSource(source);
  return { slug, title: prompt.split('\n', 1)[0].replace(/^# /, ''), version: version(prompt), prompt, source };
}

const paths = new Set();
function verifySource(source, pattern) {
  assert(pattern.test(source.path) && /^[0-9a-f]{40}$/.test(source.blob), 'Invalid source: ' + source.path);
  assert(!paths.has(source.path), 'Duplicate source: ' + source.path);
  paths.add(source.path);
}
assert.equal(manifest.lessons.length, 8);
assert.equal(manifest.skills.length, 5);
for (const [{ slug, sources }, index] of manifest.lessons.map((row, i) => [row, i])) {
  const code = 'B0' + (index + 1);
  assert.equal(sources.length, 3);
  assert(slug.startsWith(code.toLowerCase() + '-') && /^[a-z0-9-]+$/.test(slug));
  verifySource(sources[0], new RegExp('^curriculum/' + code + '-[a-z0-9-]+/LESSON\\.md$'));
  verifySource(sources[1], new RegExp('^curriculum/' + code + '-[a-z0-9-]+/EXERCISE\\.md$'));
  verifySource(sources[2], new RegExp('^datasets/' + code + '-[a-z0-9-]+\\.txt$'));
  assert.equal(sources[0].path, 'curriculum/' + code + slug.slice(3) + '/LESSON.md');
  assert.equal(sources[1].path, sources[0].path.replace('LESSON.md', 'EXERCISE.md'));
}
for (const [{ slug, source }, index] of manifest.skills.map((row, i) => [row, i])) {
  const code = 'SK0' + (index + 1);
  assert(slug.startsWith(code.toLowerCase() + '-') && /^[a-z0-9-]+$/.test(slug));
  verifySource(source, new RegExp('^skills/' + code + '-[a-z0-9-]+/quickstart\\.md$'));
  assert.equal(source.path, 'skills/' + code + slug.slice(4) + '/quickstart.md');
}

const serialize = (value) => JSON.stringify(value, null, 2) + '\n';
const build = mode !== '--check';
const snapshots = [
  ['lessons.json', build && manifest.lessons.map(snapshotLesson)],
  ['skills.json', build && manifest.skills.map(snapshotSkill)],
];
for (const [file, expected] of snapshots) {
  const url = new URL(file, content);
  if (mode === '--sync') writeFileSync(url, serialize(expected));
  if (mode === '--verify-sources') assert.equal(readFileSync(url, 'utf8').replace(/\r\n/g, '\n'), serialize(expected), 'Snapshot drift: ' + file);
}

assert.deepEqual(readdirSync(content).sort(), ['allowlist.json', 'lessons.json', 'skills.json']);
const illustrations = new URL('public/illustrations/', website);
const reviewedIllustrations = {
  'data-rules.svg': '461e4e421462eee529f426994fde04e0f39f37d3a6289f85ea15ab17516c9e03',
  'roles.svg': 'e97953d999a1375ad387086172580b257140295ef25890b3fad63def4777a591',
  'studio-editorial.webp': 'de13739c4810099d35a85d33b00e1be06f3114eab67308d2870687064e90ac57',
  'workflow.svg': 'e28fa268bbc25cb53cbe82f850b1221ece7f51b4f8367de0c882d836c294c993',
};
assert.deepEqual(readdirSync(new URL('public/', website)), ['illustrations'], 'Unreviewed public/ directory');
assert.deepEqual(readdirSync(illustrations).sort(), Object.keys(reviewedIllustrations), 'Unreviewed illustration');
for (const [name, sha] of Object.entries(reviewedIllustrations)) {
  const svg = new URL(name, illustrations);
  assert(lstatSync(svg).isFile(), 'Illustration must be a regular file: ' + name);
  assert.equal(createHash('sha256').update(readFileSync(svg)).digest('hex'), sha, 'Unreviewed illustration change: ' + name);
}

const [lessons, skills] = snapshots.map(([file]) => JSON.parse(readFileSync(new URL(file, content), 'utf8')));
assert.equal(lessons.length, 8);
assert.equal(skills.length, 5);
const restricted = /^(?:##+\s*(?:Đáp án|Ghi chú giảng viên|Kiểm duyệt|Kiểm tra\b))|(?:ANSWER-KEY\.md|\/pilot\/|\/tests\/|\.zip\b)/im;
for (const [i, row] of lessons.entries()) {
  assert.deepEqual(Object.keys(row).sort(), ['body', 'data', 'exercise', 'exerciseVersion', 'prompt', 'slug', 'sources', 'title', 'version']);
  assert.equal(row.slug, manifest.lessons[i].slug);
  assert.deepEqual(row.sources, manifest.lessons[i].sources);
  assert.equal(row.version, version(row.body));
  assert.match(row.exerciseVersion, /^\d+\.\d+(?:\.\d+)?$/);
  assert.match(row.exercise, /^## Yêu cầu\n[\s\S]+\n## Gợi ý\n[\s\S]+$/);
  assert(row.prompt.length > 20 && row.title.length > 0);
  assert(!restricted.test([row.body, row.exercise, row.prompt].join('\n')), 'Restricted content: ' + row.slug);
  assert(row.data.startsWith('DỮ LIỆU GIẢ LẬP'));
  assert.equal(gitBlob(row.data), row.sources[2].blob);
}
for (const [i, row] of skills.entries()) {
  assert.deepEqual(Object.keys(row).sort(), ['prompt', 'slug', 'source', 'title', 'version']);
  assert.equal(row.slug, manifest.skills[i].slug);
  assert.deepEqual(row.source, manifest.skills[i].source);
  assert.equal(row.version, version(row.prompt));
  assert.equal(row.title, row.prompt.split('\n', 1)[0].replace(/^# /, ''));
  assert(!restricted.test(row.prompt), 'Restricted content: ' + row.slug);
  assert.equal(gitBlob(row.prompt), row.source.blob);
}
console.log('Content OK: 29 pinned sources, 8 lessons, 8 exercises, 8 synthetic datasets, 5 verbatim quickstarts.');
