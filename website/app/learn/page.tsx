import { LessonCards, PageHeading } from '../../components/catalog';
import { ProgressBar } from '../../components/progress';

export default function Learn() {
  return <><PageHeading title="Giáo trình 8 buổi"><p>Học theo thứ tự từ B01 đến B08. Mỗi bài có ví dụ và phần thực hành riêng.</p></PageHeading><ProgressBar /><section className="section"><h2>Lộ trình học tập</h2><LessonCards /></section></>;
}
