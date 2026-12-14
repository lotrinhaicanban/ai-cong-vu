import type { Application } from './catalog';

// Mỗi mốc bắt đầu một trường mới, giữ nguyên dữ kiện từ mẫu đã chọn.
const schemas: Record<string, [string, ...[string, string][]]> = {
  UD01: ['Lịch và địa điểm', ['Thành phần:', 'Người dự và chuẩn bị']],
  UD02: ['Bên gửi, yêu cầu và hạn', ['Kênh nhận:', 'Kênh nhận và thông tin còn thiếu']],
  UD03: ['Kỳ và đơn vị tính', ['Tổ A:', 'Kế hoạch và hoàn thành từng tổ'], ['Khó khăn:', 'Khó khăn']],
  UD05: ['Kỳ báo cáo và đơn vị tính', ['Tổ,Kế hoạch', 'Bảng tiến độ'], ['Khó khăn:', 'Khó khăn']],
  UD06: ['Nguồn lần 1', ['Lần 2:', 'Nguồn lần 2']],
  UD07: ['Phạm vi và quy tắc A', ['Quy tắc mô phỏng B', 'Quy tắc B']],
  UD08: ['Số liệu tiến độ', ['Bản chép', 'Danh mục mô phỏng'], ['Đề nghị', 'Yêu cầu bổ sung']],
  UD09: ['Loại bản thảo', ['chỉ có', 'Thông tin nhìn thấy']],
  UD10: ['Bên mời, người nhận và sự kiện', ['tại phòng', 'Địa điểm'], ['lúc 8', 'Giờ và ngày']],
  UD11: ['Buổi học và ngày', ['chuyển từ', 'Giờ cũ và giờ mới'], ['Thành phần', 'Thành phần']],
  UD12: ['Bên nhận và tài liệu', ['ngày 14', 'Ngày nhận'], ['chưa kiểm', 'Tình trạng kiểm tra']],
  UD13: ['Mục đích biên tập', ['tổ A', 'Đoạn đề nghị'], ['trước 15', 'Thời hạn phải giữ']],
  UD14: ['Nguồn và số lượng', ['thiếu kỳ', 'Thông tin cần hỏi']],
  UD15: ['Kỳ gốc', ['tuần 2', 'Kỳ so sánh'], ['Hai tuần', 'Điều kiện so sánh']],
  UD16: ['Kỳ và số liệu tổ A', ['tổ B', 'Số liệu tổ B'], ['dòng tổng', 'Tổng đã ghi']],
  UD17: ['Kỳ, chỉ tiêu và tổ A', ['B để', 'Tình trạng tổ B'], ['C là', 'Số liệu tổ C']],
  UD18: ['Trang mở đầu', ['nội dung', 'Khoảng trang nội dung'], ['và phụ lục', 'Trang phụ lục']],
  UD19: ['Dự thảo A', ['Bản B', 'Dự thảo B'], ['Chưa chọn', 'Tình trạng chọn bản']],
  UD20: ['Thuật ngữ mục 1', ['Mục 2', 'Thuật ngữ mục 2'], ['Mục 3', 'Mục cần làm rõ']],
  UD21: ['Chủ đề tài liệu A', ['B về', 'Chủ đề tài liệu B'], ['C về', 'Chủ đề tài liệu C']],
  UD22: ['Ngày chốt số liệu', ['và nộp', 'Ngày nộp báo cáo']],
  UD23: ['Phụ lục theo thư', ['Danh sách', 'Tệp thực nhận']],
  UD24: ['Căn cứ và vị trí', ['Bản tin', 'Nhận định cần rà']],
  UD25: ['Điều kiện giả lập', ['Tổ A', 'Tình trạng nộp phiếu']],
  UD26: ['Khung giờ giao ban', ['Cập nhật', 'Thời lượng các phần']],
  UD27: ['Ngày họp', ['Tổ A', 'Đề xuất và trạng thái'], ['Tổ B', 'Việc đã nhận']],
  UD28: ['Việc và hạn của tổ A', ['Tổ B', 'Điều kiện phối hợp'], ['Việc rà', 'Việc chưa giao']],
  UD29: ['Phòng và ngày', ['buổi họp', 'Giờ họp'], ['và buổi', 'Giờ tập huấn']],
  UD30: ['Đề nghị của tổ', ['nhưng chưa', 'Dữ kiện cần hỏi']]
};

export function fieldsFor(item: Application) {
  const [first, ...parts] = schemas[item.id];
  const starts = [0, ...parts.map(([marker]) => item.sample.indexOf(marker))];
  return [first, ...parts.map(([, label]) => label)].map((label, i) => {
    if (i && starts[i] <= starts[i-1]) throw Error(item.id + ' thiếu mốc ' + label);
    return { label, example: item.sample.slice(starts[i], starts[i+1]).trim() };
  });
}

export function validField(id: string, index: number, value: string) {
  if (!/[\p{L}\p{N}]/u.test(value) || value.length > 6000) return false;
  const quantities = (id === 'UD15' && index < 2) || id === 'UD16' || id === 'UD26' || id === 'UD29';
  return !quantities || /\d/.test(value);
}
