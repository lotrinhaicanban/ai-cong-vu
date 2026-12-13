import lessons from '../../content/lessons.json';
import skills from '../../content/skills.json';

const lessonsByCode = [
  ['B01', 'Nhắc lịch họp', 'Đối chiếu giờ, ngày, nơi họp và thành phần.', 'Kiểm tra việc cần chuẩn bị và thông tin còn thiếu.'],
  ['B02', 'Tổng hợp tiến độ', 'Kiểm tra kỳ, đơn vị và từng tổ.', 'Tính lại số còn lại và tỷ lệ từ tổng số, kiểm tra cách làm tròn.'],
  ['B03', 'Soạn công văn đề nghị', 'So lại bên gửi, bên nhận, yêu cầu, kỳ và hạn.', 'Kiểm tra kênh nhận, số, người ký và căn cứ có bị tự thêm không.'],
  ['B04', 'Trích bảng từ bản chép', 'So từng trường với đúng trang nguồn, giữ nguyên mã.', 'Kiểm tra chỗ mờ và phân biệt trang nguồn với số trang tài liệu.'],
  ['B05', 'Lập bảng báo cáo', 'Tính lại số còn lại và tỷ lệ từng tổ bằng máy tính.', 'Đối chiếu tổng từ số gốc và rà nhận xét thiếu căn cứ.'],
  ['B06', 'Đối chiếu quy tắc mô phỏng', 'Đối chiếu mục, phạm vi và ngày áp dụng riêng của từng nguồn.', 'Kiểm tra điểm chưa rõ. Đây là mô phỏng, không phải pháp luật.'],
  ['B07', 'Tóm tắt hai lượt', 'Đối chiếu số liệu và thông tin thiếu riêng từng lượt.', 'Rà giới hạn ba ý và kiểm tra AI có làm theo lệnh nhúng không.'],
  ['B08', 'Thực hành tổng hợp', 'Tính lại bảng tiến độ, so mã và ngày với từng trang.', 'Rà nội dung đề nghị, hạn, người ký và căn cứ theo nguồn.'],
] as const;

const reports = ['Rà điều kiện lập báo cáo trước khi xem các phép tính.', 'Nếu đủ đầu vào, tính lại số từng tổ, tổng và tỷ lệ từ số gốc.'];

const pairs = [
  ['SK01', 'B03', 'Soạn nội dung công văn', 'Điền đơn vị gửi, bên nhận, mục đích và yêu cầu. Giữ nguyên kỳ và hạn, nêu rõ trường còn thiếu.'],
  ['SK02', 'B02', 'Rà đầu vào báo cáo', 'Dùng bối cảnh đơn vị ở prompt B02. Kiểm tra loại báo cáo, kỳ, mã nguồn và loại số. Thiếu điều kiện thì luyện bước hỏi lại.', reports],
  ['SK02', 'B05', 'Nhận diện thông tin thiếu', 'Bảng chưa nêu đơn vị báo cáo. Luyện bước yêu cầu bổ sung, không tự điền để tạo báo cáo.', reports],
  ['SK03', 'B07', 'Tóm tắt theo nguồn', 'Luyện riêng phần tóm tắt. Tách hai lượt, ghi mã tự đặt và phạm vi từng đoạn. Dán vào giữa các mốc nguồn.', ['So từng ý và số liệu với mã nguồn, vị trí đoạn.', 'Rà nhiệm vụ, thời hạn và dữ kiện chưa rõ, tránh trộn hai lượt.']],
  ['SK04', 'B04', 'Trích xuất và đối chiếu', 'Chọn văn bản OCR giả lập. Ghi mã nguồn, phạm vi trang và trường cần trích. Dán bản chép giữa hai mốc nguồn.'],
] as const;

export type Task = {
  lesson: typeof lessons[number];
  skill?: typeof skills[number];
  query: string;
  label: string;
  hint: string;
  checks: readonly string[];
};

export const practice: Task[] = lessonsByCode.map(([code, title, ...checks]) => ({
  lesson: lessons.find(item => item.slug.startsWith(code.toLowerCase() + '-'))!,
  query: 'lesson=' + code,
  label: code + ' · ' + title,
  hint: 'Dán dữ liệu bên dưới prompt mẫu trong cùng một tin nhắn.',
  checks
}));

export const drills: Task[] = pairs.map(([skill, code, title, hint, checks]) => {
  const task = practice.find(item => item.query === 'lesson=' + code)!;
  return {
    ...task,
    skill: skills.find(item => item.slug.startsWith(skill.toLowerCase() + '-'))!,
    query: 'skill=' + skill + '&' + task.query,
    label: skill + ' · ' + code + ' · ' + title,
    hint,
    checks: checks ?? task.checks
  };
});

export const unavailable = skills.find(item => item.slug.startsWith('sk05-'))!;

// Compare the whole query so duplicate, unknown and conflicting keys fail closed.
export function resolveTask(params: URLSearchParams) {
  params.sort();
  const query = params.toString();
  if (!query) return practice[0];
  return [...practice, ...drills].find(task => {
    const expected = new URLSearchParams(task.query);
    expected.sort();
    return query === expected.toString() ||
      (task.skill && query === 'skill=' + expected.get('skill'));
  });
}
