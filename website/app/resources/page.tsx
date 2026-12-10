import { Icon } from '../../components/icon';
import { PageHeading } from '../../components/catalog';

const sources = [['Nghị định 30/2020/NĐ-CP','https://chinhphu.vn/?docid=199378&pageid=27160','Metadata ban hành 05/03/2020'],['Công báo 283+284','https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-30-2020-nd-cp-30858/30246.htm','Hiệu lực ban đầu 05/03/2020 theo hồ sơ nguồn'],['Bản ký Nghị định 30','https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/03/30.signed.pdf','Đọc bản gốc và phụ lục'],['Danh mục mẫu Phụ lục III','https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/03/30.signed.pdf#page=41','Chưa đối chiếu từng mẫu']];
const groups = [['Thông tin văn bản và Công báo', sources.slice(0, 2)], ['Bản ký và danh mục mẫu', sources.slice(2)]] as const;

export default function Resources() {
  return <>
    <PageHeading title="Thư viện văn thư"><p>Danh mục nguồn chính thức theo hồ sơ nguồn ngày 10/12/2026.</p></PageHeading>
    <aside className="notice"><Icon name="info" /><span>Chưa duyệt chuyên môn; hiệu lực hiện hành đầy đủ và lịch sử sửa đổi còn cần xác minh.</span></aside>
    {groups.map(([name, entries]) => <section key={name} className="section"><h2>{name}</h2><div className="lab-grid">{entries.map(([title, url, desc]) =>
      <a className="card card-link" href={url} key={url}><div className="card-meta"><span className="icon-tile"><Icon name="file" /></span><Icon name="arrow" size={18} /></div><h3>{title}</h3><p>{desc}</p></a>
    )}</div></section>)}
    <section className="reading-card"><h2>Kiến thức cần duyệt trước khi đưa vào lớp</h2><p>Loại văn bản, mẫu, thể thức, thẩm quyền ký, viết hoa, soạn thảo và checklist. Chưa công bố quy tắc chi tiết vì chưa có người duyệt. Không dùng AI để tự xác nhận hợp pháp.</p></section>
  </>;
}
