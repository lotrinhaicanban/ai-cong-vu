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

 
// Presentation only: index and lesson landing share one approved-course signpost.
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
