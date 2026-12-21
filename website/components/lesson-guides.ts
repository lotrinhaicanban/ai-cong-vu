// Supplemental reflection prompts. Never grade a learner or supply an exercise key.
export const guides: Record<string, [string, string, string]> = {
  B02: [
    'Bạn nhận số liệu từ ba tổ. Làm sao giao việc để AI lập bảng tiến độ mà không đoán nguyên nhân chậm?',
    'Khi giao việc, chỉ nói “viết báo cáo” thì người nhận còn phải hỏi gì?',
    'Nêu nhiệm vụ, bối cảnh, dữ liệu được phép, đầu ra và cách kiểm soát. Thử đọc yêu cầu như người chưa biết việc.'
  ],
  B03: [
    'Đơn vị A cần tổ B gửi bảng tiến độ. Bạn hãy soạn phần đề nghị sao cho người nhận biết cần gửi gì và khi nào.',
    'Kỳ báo cáo và hạn gửi có cùng ý nghĩa không?',
    'Kỳ giới hạn số liệu cần lấy. Hạn gửi cho biết khi nào phải chuyển kết quả. So từng mốc riêng với nguồn.'
  ],
  B04: [
    'Bạn có bản chép từ ba trang, một vài ô bị mờ. Hãy lập bảng để người khác tìm lại được từng chi tiết.',
    'Vì sao phải ghi vị trí nguồn ngay cả khi đã có mã tài liệu?',
    'Vị trí giúp người kiểm tra quay lại đúng dòng, kể cả khi mã bị mờ hoặc nghi trùng. Bài dùng bản chép mô phỏng.'
  ],
  B05: [
    'Bạn cần viết nhận xét ngắn từ bảng kế hoạch và kết quả của từng tổ. Hãy kiểm tra số liệu trước khi nhận xét.',
    'Trước khi cộng hai dòng, bạn cần so những gì?',
    'Kiểm tra kỳ, đơn vị tính và phạm vi. Tách số lượng khỏi tỷ lệ và rà xem có dòng nào bị tính hai lần.'
  ],
  B06: [
    'Hai tổ có hai quy tắc mô phỏng khác nhau. Hãy tìm đúng mục áp dụng trước khi trả lời câu hỏi về hạn gửi.',
    'Có trích dẫn do AI đưa ra là đủ để sử dụng chưa?',
    'Cần mở nguồn, đối chiếu mục, phạm vi và hiệu lực. Bài chỉ dùng quy tắc hư cấu, không xác nhận căn cứ pháp lý.'
  ],
  B07: [
    'Bạn phải tóm tắt hai lượt ghi nhận công việc. Hãy dùng lại một hướng dẫn mà vẫn tách biệt hai nguồn.',
    'Khi đổi nguồn, phần nào của hướng dẫn có thể dùng lại?',
    'Giữ quy trình và tiêu chí kiểm tra. Xác định lại đầu vào và quyền sử dụng cho từng lượt, không mang dữ kiện cũ sang.'
  ],
  B08: [
    'Bạn nhận bảng tiến độ và bản chép tài liệu. Hãy tạo hai bảng và một đề nghị bổ sung để từng phần đều có thể kiểm tra.',
    'Nếu một dữ kiện thay đổi, cần rà lại phần nào?',
    'Tìm các phép tính và nhận xét phụ thuộc dữ kiện đó, đối chiếu lại từng phần rồi mới lưu bản nháp.'
  ]
};

// Signposts only. The pinned lesson content remains the source of record.
const topics = ['ai', 'learning', 'document', 'digitization', 'data', 'safety', 'ai', 'verification'];

const goals = [
  'Viết bản nháp nhắc họp và kiểm tra từng chi tiết với dữ liệu giả lập.',
  'Viết yêu cầu có đủ năm thành phần và kiểm tra kết quả tổng hợp tiến độ.',
  'Soạn bản nháp văn bản hành chính và đối chiếu với thông tin nguồn.',
  'Trích dữ liệu từ bản chép giả lập, giữ vị trí nguồn và đánh dấu chỗ mờ.',
  'Tính và kiểm tra số liệu trước khi viết báo cáo ngắn.',
  'Đối chiếu căn cứ với nguồn chính thức, ghi phạm vi và phần chưa xác minh.',
  'Dùng lại hướng dẫn AI Skill trong hai cuộc trò chuyện và kiểm tra kết quả.',
  'Tạo ba đầu ra, đối chiếu nguồn và sửa lỗi trong bài tập tổng hợp.',
];

export function lessonOverview(code: string) {
  const index = Number(code.slice(1)) - 1;
  return { goal: goals[index], topic: topics[index] };
}

// Each cue asks the learner to notice or do one thing; it does not give the exercise answer.
type Cues = { understand: string; example: string; act: string; verify: string };
export const cues: Record<string, Cues> = {
  B01: { understand: 'AI giúp viết nháp. Bạn kiểm tra lại từng chi tiết trước khi dùng.', example: 'Tìm giờ họp, phòng họp và thành phần trong nguồn, rồi dò ba mục đó trong lời nhắc.', act: 'Mở chat mới, dán yêu cầu và mẫu B01 để viết nháp lời nhắc họp.', verify: 'So từng thông tin với nguồn. Nếu chưa có tên chủ trì, ghi là chưa rõ.' },
  B02: { understand: 'Nêu đủ việc cần làm, bối cảnh, dữ liệu, đầu ra và cách kiểm tra.', example: 'Chỉ ra phần giới hạn AI suy đoán khi dữ liệu chưa đủ.', act: 'Giao cho AI tổng hợp tiến độ theo tổ bằng mẫu B02.', verify: 'So số trong bảng với mẫu và xem có nguyên nhân hay thời hạn nào bị tự thêm không.' },
  B03: { understand: 'Kỳ báo cáo và hạn gửi là hai mốc khác nhau. Đối chiếu riêng từng mốc.', example: 'Tìm trong bản nháp ai cần gửi gì và gửi trước khi nào.', act: 'Dùng mẫu B03 để soạn nội dung đề nghị gửi bảng tiến độ.', verify: 'So nhiệm vụ và thời hạn với nguồn. Không tự chọn kênh nhận, số văn bản, người ký hay căn cứ.' },
  B04: { understand: 'Mỗi ô cần có chỗ đối chiếu trong nguồn. Thấy mờ thì đánh dấu, không đoán.', example: 'Theo một dòng từ bản chép đến bảng: mã, trường bị mờ và số trang nguồn.', act: 'Tạo bảng từ bản chép giả lập B04, ghi vị trí nguồn cho từng dòng.', verify: 'Đối chiếu từng ô; chỗ mờ vẫn để chưa xác định. Bản chép không thay thế bản gốc.' },
  B05: { understand: 'Chỉ cộng các dòng cùng kỳ, phạm vi và đơn vị. Kiểm phép tính trước khi nhận xét.', example: 'Tìm số gốc được dùng để tính tỷ lệ, rồi kiểm phép tính.', act: 'Tính số liệu mẫu B05 và viết một nhận xét ngắn có căn cứ.', verify: 'Tính lại tổng và tỷ lệ. Không tự bổ sung số lượng bản quét mờ.' },
  B06: { understand: 'Mở nguồn và đối chiếu mục, phạm vi, thời điểm. Trích dẫn của AI chưa đủ.', example: 'Xem vì sao hai tổ không nhất thiết có cùng hạn gửi trong tình huống mô phỏng.', act: 'Dùng quy tắc hư cấu B06 để đối chiếu câu hỏi về hạn gửi, không dùng làm căn cứ pháp lý.', verify: 'Ghi nguồn, mục, phạm vi và phần chưa xác minh. Đừng áp quy tắc của tổ này cho tổ kia.' },
  B07: { understand: 'Dùng lại cách làm, không dùng lại dữ kiện. Kiểm dữ liệu mới ở mỗi lượt.', example: 'Phân biệt phần hướng dẫn giữ nguyên và phần dữ liệu phải thay khi chuyển lượt.', act: 'Thử cùng hướng dẫn với hai lượt mẫu B07 trong hai cuộc trò chuyện riêng.', verify: 'So kết quả với nguồn riêng của từng lượt. Không mang số liệu hay hạn cũ sang.' },
  B08: { understand: 'Tách ba đầu ra để dễ kiểm: bảng tiến độ, bảng trích xuất và đề nghị bổ sung.', example: 'Theo một dữ kiện nguồn qua từng đầu ra, rồi xác định phần nào phải sửa nếu nguồn đổi.', act: 'Dùng mẫu B08 để làm hai bảng và một đề nghị bổ sung, đều ở dạng bản nháp.', verify: 'Kiểm phép tính, đánh dấu ô mờ và đọc lại đề nghị để chắc không tự thêm hạn hay người ký.' },
};

// Short, worked examples from the published synthetic data, not the exercise key.
export const quickExamples: Record<string, string> = {
  B01: 'Nguồn ghi 09:00 → lời nhắc cũng ghi 09:00.',
  B02: 'Nguồn ghi đơn vị “tài liệu” → bảng không đổi sang “hồ sơ”.',
  B03: '“Kỳ 01–07/12” là thời gian lấy số liệu; “trước 16:00” là mốc gửi.',
  B04: 'Trang 2 ghi “ngày [mờ]” → để chưa xác định, kèm vị trí trang 2.',
  B05: 'Tổ A: 40 tài liệu đã làm trên 50 tài liệu kế hoạch → lấy 40 ÷ 50.',
  B06: 'Nguồn hư cấu B ghi chưa có giờ gửi → không lấy giờ từ quy tắc của tổ A.',
  B07: 'Lượt 2 chưa có số còn lại → không mang số của lượt 1 sang.',
  B08: 'TL-09 ghi ngày mờ → đánh dấu cần bổ sung, không tự điền ngày.',
};
