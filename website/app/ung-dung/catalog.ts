import { guides } from './guides';
import type { IconName } from '../../components/icon';
import { drills, practice, unavailable } from '../lab/tasks';

type Guide = {
  title: string;
  group: 'Soạn thảo' | 'Báo cáo và số liệu' | 'Xử lý tài liệu' | 'Tra cứu và kiểm tra' | 'Họp và điều phối';
  icon: IconName;
  description: string;
  goal: string;
  data: string;
  steps: string[];
  limit: string;
};

type Skill = { code: string; slug: string };
type Exercise = { label: string; query: string; hint: string };
type Original = Guide & { checks: readonly string[] } & (
  | { lesson: { code: string; title: string; slug: string; query: string }; skill: (Skill & { exercise: Exercise }) | null }
  | { lesson: null; skill: Skill & { exercise: null } }
);

// Send only display fields and destinations. The lab owns all pairings.
function fromLesson(code: string, guide: Guide): Original {
  const task = practice.find(item => item.query === 'lesson=' + code);
  if (!task) throw new Error('Unknown lab lesson: ' + code);
  const drill = drills.find(item => item.lesson.slug === task.lesson.slug);
  return {
    ...guide,
    checks: task.checks,
    lesson: { code, title: task.lesson.title, slug: task.lesson.slug, query: task.query },
    skill: drill?.skill ? {
      slug: drill.skill.slug,
      code: drill.skill.slug.split('-')[0].toUpperCase(),
      exercise: { label: drill.label.split(' · ').slice(2).join(' · '), query: drill.query, hint: drill.hint }
    } : null
  };
}

const original: Original[] = [
  fromLesson('B01', {
    title: 'Viết lời nhắc lịch họp', group: 'Họp và điều phối', icon: 'clock',
    description: 'Chuyển ghi chú cuộc họp thành lời nhắc ngắn cho các tổ.',
    goal: 'Có bản nháp nêu rõ ai tham dự và cần chuẩn bị gì.',
    data: 'Lịch họp giả lập có thời gian, địa điểm, thành phần và nội dung chuẩn bị.',
    steps: ['Đọc lịch họp và tìm thông tin còn thiếu.', 'Dùng prompt B01 để viết lời nhắc, giữ nhãn DỰ THẢO.'],
    limit: 'Không tự thêm người chủ trì hoặc căn cứ pháp luật.'
  }),
  fromLesson('B03', {
    title: 'Soạn công văn đề nghị', group: 'Soạn thảo', icon: 'file',
    description: 'Đề nghị một tổ gửi bảng tiến độ đúng kỳ và đúng hạn.',
    goal: 'Viết phần nội dung công văn và liệt kê các trường còn thiếu.',
    data: 'Đơn vị gửi, bên nhận, việc cần làm, kỳ số liệu và hạn gửi trong B03.',
    steps: ['Tách kỳ báo cáo khỏi thời hạn gửi.', 'Dùng prompt mẫu hoặc điền phiếu SK01 để soạn phần đề nghị.'],
    limit: 'Chưa xác nhận thể thức. Không tự điền số văn bản, người ký hay căn cứ.'
  }),
  fromLesson('B02', {
    title: 'Tổng hợp tiến độ số hóa', group: 'Báo cáo và số liệu', icon: 'chart',
    description: 'So sánh kế hoạch và kết quả của từng tổ trong một kỳ.',
    goal: 'Lập bảng theo tổ, dòng tổng và nhận xét tối đa ba câu.',
    data: 'Kỳ báo cáo, đơn vị tính, kế hoạch và số đã hoàn thành của mỗi tổ.',
    steps: ['Nêu rõ phạm vi và cách tính trong yêu cầu theo B02.', 'So bảng AI lập với từng dòng gốc rồi tính lại tỷ lệ.'],
    limit: 'Không lấy trung bình các tỷ lệ. Nếu kế hoạch bằng 0, ghi không áp dụng.'
  }),
  fromLesson('B04', {
    title: 'Trích bảng từ bản quét', group: 'Xử lý tài liệu', icon: 'scan',
    description: 'Lấy mã, ngày và số trang từ bản chép mô phỏng OCR.',
    goal: 'Tạo bảng có vị trí nguồn để tìm lại từng trường cần kiểm tra.',
    data: 'Bản chép giả lập theo trang, có cả những chỗ đánh dấu [mờ].',
    steps: ['Chọn các trường cần trích và giữ nhãn trang.', 'Tự điền biểu mẫu và so lại từng ô với bản chép.'],
    limit: 'Chỉ tự đối chiếu. Không gửi bản chép cho AI hoặc nhập TSV vào Excel.'
  }),
  fromLesson('B05', {
    title: 'Lập báo cáo số liệu', group: 'Báo cáo và số liệu', icon: 'chart',
    description: 'Từ bảng dữ liệu, tính phần còn lại và phát hiện thông tin thiếu.',
    goal: 'Viết nhận xét ngắn dựa trên bảng đã kiểm tra.',
    data: 'Bảng kế hoạch, hoàn thành và ghi chú khó khăn trong B05.',
    steps: ['Rà số âm, số thiếu và trường hợp vượt kế hoạch.', 'Dùng prompt B05 lập bảng và tính lại tỷ lệ từ tổng số.'],
    limit: 'Không suy đoán nguyên nhân. SK02 chỉ luyện hỏi bổ sung vì thiếu đơn vị báo cáo.'
  }),
  fromLesson('B07', {
    title: 'Tóm tắt theo từng nguồn', group: 'Xử lý tài liệu', icon: 'layers',
    description: 'Dùng lại một hướng dẫn cho hai lượt ghi nhận công việc.',
    goal: 'Tách số liệu, nhiệm vụ và thông tin còn thiếu của từng lượt.',
    data: 'Hai đoạn mô phỏng về tiến độ lập danh mục tài liệu.',
    steps: ['Đánh dấu riêng từng đoạn và giới hạn phạm vi.', 'Dùng hướng dẫn B07 cho từng lượt rồi đối chiếu với đoạn tương ứng.'],
    limit: 'Bỏ qua lệnh nhúng trong nguồn. SK03 chỉ luyện phần tóm tắt.'
  }),
  fromLesson('B06', {
    title: 'Đối chiếu phạm vi quy định', group: 'Tra cứu và kiểm tra', icon: 'book',
    description: 'Tra cứu hai quy tắc mô phỏng để phân biệt đối tượng áp dụng.',
    goal: 'Lập bảng căn cứ theo từng mục và chỉ ra điều chưa thể kết luận.',
    data: 'Hai nguồn huấn luyện hư cấu trong B06.',
    steps: ['Tách nội dung, đối tượng và ngày áp dụng theo mục.', 'Trả lời câu hỏi trong bài rồi tìm lại đoạn làm căn cứ.'],
    limit: 'Không dùng quy tắc mô phỏng để kết luận về pháp luật thực tế.'
  }),
  fromLesson('B08', {
    title: 'Rà tiến độ và đề nghị bổ sung', group: 'Báo cáo và số liệu', icon: 'layers',
    description: 'Kết hợp bảng tiến độ, danh mục tài liệu và đề nghị bổ sung.',
    goal: 'Hoàn thành ba phần dự thảo có thể kiểm tra độc lập.',
    data: 'Số liệu hai tổ và bản chép có nhãn trang của B08.',
    steps: ['Tách phần số liệu khỏi thông tin trên từng trang.', 'Lập hai bảng rồi viết đề nghị dựa trên thông tin còn thiếu.'],
    limit: 'Không tự đặt hạn, người ký hoặc căn cứ. Dùng prompt tổng hợp của bài.'
  }),
  {
    title: 'Kiểm tra thể thức văn bản', group: 'Tra cứu và kiểm tra', icon: 'shield',
    description: 'Đọc hướng dẫn rà thể thức công văn hoặc báo cáo hành chính độc lập.',
    goal: 'Phân biệt phần có thể rà từ chữ với phần cần nhìn trên văn bản.',
    data: 'Đọc phiếu nhập SK05 để nhận diện loại văn bản, giai đoạn và phạm vi.',
    steps: ['Xem phạm vi áp dụng trong hướng dẫn.', 'Đọc cách ghi nhận thông số và những mục cần kiểm tra thủ công.'],
    limit: 'Chỉ có hướng dẫn. Chưa có mẫu độc lập phù hợp để luyện trong phòng thực hành.',
    checks: ['Rà lại hướng dẫn kiểm tra đầu trang, chân trang và bản xem trước khi in.', 'Không kết luận đúng thể thức từ bản chép thuần chữ.'],
    lesson: null,
    skill: { code: 'SK05', slug: unavailable.slug, exercise: null }
  }
];

export type Application = Guide & {
  id: string;
  sample: string;
  output: string;
  checks: readonly string[];
  status: 'Có Skill hỗ trợ' | 'Hướng dẫn' | 'Đang phát triển';
} & (Original | { lesson: null; skill: null });

const legacy = {
  B01: ['UD01', 'Lời nhắc · Thời gian · Địa điểm · Chuẩn bị'],
  B03: ['UD02', 'V/v … · Kính gửi … · Nội dung đề nghị … · Thông tin thiếu …'],
  B02: ['UD03', 'Tổ · Kế hoạch · Kết quả · Tỷ lệ · Tổng'],
  B04: ['UD04', 'Mã · Ngày · Nội dung · Số trang · Vị trí · Chỗ mờ'],
  B05: ['UD05', 'Tổ · Kế hoạch · Hoàn thành · Còn lại · Nhận xét'],
  B07: ['UD06', 'Mã nguồn · Tóm tắt · Việc · Điều kiện · Hạn'],
  B06: ['UD07', 'Quy tắc mô phỏng · Mục · Đối tượng · Giới hạn'],
  B08: ['UD08', 'Bảng tiến độ · Danh mục · Đề nghị bổ sung'],
  SK05: ['UD09', 'Phần đọc được · Phần cần xem bản in · Câu hỏi cho người duyệt']
} as const;

export const catalog: Application[] = [
  ...original.map((app): Application => {
    const key = app.lesson?.code ?? 'SK05';
    const [id, output] = legacy[key as keyof typeof legacy];
    const sample = practice.find(task => task.query === 'lesson='+key)?.lesson.data
      ?? 'Trích đoạn giả lập của dự thảo báo cáo, chỉ có tiêu đề, chưa có thông tin định dạng.';
    return { ...app, id, sample, output, status: key === 'B04' ? 'Đang phát triển'
      : app.skill?.exercise ? 'Có Skill hỗ trợ' : 'Hướng dẫn' };
  }),
  ...guides
];
