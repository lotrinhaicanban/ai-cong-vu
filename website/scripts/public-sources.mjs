export const lessonSources = [
  ["B01-lam-quen-ai", "B01-meeting.txt"],
  ["B02-giao-viec-cho-ai", "B02-progress.txt"],
  ["B03-soan-thao-van-ban", "B03-soan-thao-van-ban.txt"],
  ["B04-so-hoa-tai-lieu", "B04-so-hoa-tai-lieu.txt"],
  ["B05-bao-cao-so-lieu", "B05-bao-cao-so-lieu.txt"],
  ["B06-tra-cuu-phap-luat", "B06-tra-cuu-phap-luat.txt"],
  ["B07-su-dung-ai-skill", "B07-su-dung-ai-skill.txt"],
  ["B08-thuc-hanh-tong-hop", "B08-thuc-hanh-tong-hop.txt"],
];

export const skillRoot = "skills/SK01-soan-thao-cong-van";
export const skillUrl = "/skills/sk01-soan-thao-cong-van";
export const skillParts = {
  "SKILL.md": "",
  "quickstart.md": "#quickstart",
  "examples/demo.md": "#example",
  "checklist.md": "#checklist",
  "templates/input.md": "#input",
  "templates/draft.md": "#draft",
};

export const datasetUrl = (filename) => "/materials/" + filename;
export const lessonUrl = (folder) => "/learn/" + folder.toLowerCase();

export const published = Object.fromEntries([
  ...lessonSources.flatMap(([folder, file]) => [
    ["curriculum/" + folder + "/LESSON.md", lessonUrl(folder)],
    ["curriculum/" + folder + "/EXERCISE.md", lessonUrl(folder) + "#exercise"],
    ["datasets/" + file, datasetUrl(file)],
  ]),
  ...Object.entries(skillParts).map(([file, anchor]) => [skillRoot + "/" + file, skillUrl + anchor]),
]);

// Existing references reviewed for exclusion from the student edition.
export const excludedLinks = new Set([
  ...lessonSources.map(([folder]) => "curriculum/" + folder + "/ANSWER-KEY.md"),
  "pilot/templates/ASSESSMENT.md",
  skillRoot + "/tests/TEST-CASES.md",
  skillRoot + "/references/platforms.md",
]);

export const summaries = {
  "research/TASK-002-legal-framework.md": "/safety",
  [skillRoot + "/references/legal.md"]: "/resources#official",
};
