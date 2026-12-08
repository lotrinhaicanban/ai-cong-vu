import snapshot from "../../content/snapshot.json";

export const { lessons, skill } = snapshot;
export const skillCatalog = [
  { code: "SK01", title: skill.title, href: skill.href, status: "Bản nháp v" + skill.version },
  { code: "SK02", title: "Báo cáo", href: "/skills/sk02-bao-cao", status: "Chưa tích hợp vào website" },
  { code: "SK03", title: "Tóm tắt", href: "/skills/sk03-tom-tat", status: "Chưa tích hợp vào website" },
  { code: "SK04", title: "Số hóa", href: "/skills/sk04-so-hoa", status: "Chưa phát triển" },
  { code: "SK05", title: "Thể thức", href: "/skills/sk05-the-thuc", status: "Chưa phát triển" },
];
