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
  'data-rules.svg': '4e8cc8fc7587beba39b177ec85b497ae3a31c70b6904e0638c1d34d3812c21e7',
  'digital-workspace.svg': '4c1930c62fd34d160c8cebab8df33775fcdded614b8e5bcc0240689b8f5b3481',
  'roles.svg': '53458d2cdb935c12074f720df799046fb565c752c1fdb3d7e8e80e23d3ae01c5',
  'topic-ai.svg': '2896c05698aaf6eccab90aa2744aef9b7a04c822ea4b816cb1cf881a784a9b40',
  'topic-data.svg': '5e6a3e10b1833063b4c2bc430066935c9bcf886d77d51951f16a16e18ce769d5',
  'topic-digitization.svg': '1892afe64acf4588ed90aa96a15d03750fc179ab19f1ba90a514a6447ee3536c',
  'topic-document.svg': '9ad8d4581d17021aac2d6f00fa93738340c37205b4e71e2be2a4dfaaef4bb0e7',
  'topic-learning.svg': '70e665953dbd04e375e35352e13e4cde90d6070a1e733f998c9000eb38c4bbf7',
  'topic-safety.svg': '8239f2d9bcda3e182483cdda6ac7ed33bd0c258dc8e05646f06a8653357d8d74',
  'topic-verification.svg': 'dffe8f7b85d35a48975cdd11230e2daaefc0f576ab5156ebcbf12f2646e95626',
};
assert.deepEqual(readdirSync(new URL('public/', website)).sort(), ['course-showcase.html', 'illustrations', 'toolkit'], 'Unreviewed public/ directory');
const toolkit = new URL('public/toolkit/', website);
const downloads = JSON.parse(readFileSync(new URL('toolkit-hashes.json', import.meta.url), 'utf8'));
const expectedNames = manifest.skills.flatMap(({ slug }) =>
  (slug.startsWith('sk04-') ? ['-form.md'] : ['.zip', '-prompt.txt', '-form.md'])
    .map(suffix => slug.slice(0, 4) + suffix)).sort();
assert.equal(expectedNames.length, 13);
assert(lstatSync(toolkit).isDirectory(), 'Expected toolkit directory');
assert.deepEqual(Object.keys(downloads).sort(), expectedNames);
assert.deepEqual(readdirSync(toolkit).sort(), expectedNames);
for (const name of expectedNames) {
  assert.match(name, /^sk0[1-5](?:\.zip|-prompt\.txt|-form\.md)$/);
  const asset = new URL(name, toolkit);
  assert(lstatSync(asset).isFile(), 'Expected regular download');
  assert.equal(createHash('sha256').update(readFileSync(asset)).digest('hex'), downloads[name], name);
}
const showcase = new URL('public/course-showcase.html', website);
assert(lstatSync(showcase).isFile(), 'Expected a regular showcase HTML file');
assert.equal(createHash('sha256').update(readFileSync(showcase)).digest('hex'),
  '04fe81b8b8efafa20cbae93c059566ce46b9994b2502047be5dcab3648c752bb',
  'Unreviewed course showcase');
if (build) {
  assert.deepEqual(readFileSync(showcase),
    readFileSync(new URL('media/course-showcase/AI-Cong-Vu-Premium.html', repository)),
    'Showcase differs from approved archive');
}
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
