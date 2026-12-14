import Link from 'next/link';
import { notFound } from 'next/navigation';
import skills from '../../../content/skills.json';
import Content from '../../../components/markdown';
import Copy from '../../../components/copy';
import { PageHeading, skillNames } from '../../../components/catalog';
import { Accordion, splitSections } from '../../../components/reading';
import { Icon } from '../../../components/icon';

export function generateStaticParams() {
  return skills.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;

export default async function Skill({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = skills.findIndex(entry => entry.slug === slug);
  const skill = skills[index];
  if (!skill) notFound();
  const code = skill.slug.slice(0, 4);
  if (code === 'sk04') return <>
    <Link className="back" href="/skills">← AI Skills</Link>
    <PageHeading title={skillNames[index]}>
      <p><span className="pill">SK04</span> Đang hoàn thiện</p>
    </PageHeading>
    <section className="reading-card" aria-labelledby="toolkit">
      <h2 id="toolkit">Đối chiếu bản chép giả lập</h2>
      <p><strong>Bản đào tạo v{skill.version} · Chưa nghiệm thu</strong></p>
      <p>Chỉ tải được biểu mẫu. Quickstart, prompt và gói ZIP tạm khóa trong khi rà soát an toàn.</p>
      <ol>
        <li>Xác nhận quyền dùng bản chép giả lập cho toàn bộ trang trước khi đọc. Nếu chưa rõ, hãy dừng.</li>
        <li>Ghi mã nguồn và vị trí từng dòng. So lại mã, ngày, nội dung và số trang. Không đoán chữ mờ.</li>
        <li>Không dùng hồ sơ thật, không chạy công thức hoặc nhập TSV vào Excel.</li>
      </ol>
      <div className="actions">
        <a className="btn" href="/toolkit/sk04-form.md" download>Tải biểu mẫu MD</a>
        <Link className="btn secondary" href="/lab/?skill=SK04">Tự đối chiếu trong phòng thực hành</Link>
        <Link href="/safety">Quy tắc an toàn</Link>
      </div>
    </section>
  </>;
  const { intro, sections } = splitSections(skill.prompt.replace(/^# .*\n/, ''));

  return <>
    <Link className="back" href="/skills">← AI Skills</Link>
    <PageHeading title={skillNames[index]}><p><span className="pill">SK0{index + 1}</span> {skill.title} · Bản nháp</p></PageHeading>
    <div className="reading-layout">
      <aside className="reading-aside"><nav className="toc" aria-label="Quy trình Skill"><strong>Các bước thực hiện</strong><ol>{sections.map(section => <li key={section.id}><a href={'#' + section.id}>{section.title}</a></li>)}</ol></nav></aside>
      <div className="reading-main">
        <section className="reading-card" aria-labelledby="toolkit">
          <h2 id="toolkit">Tải bộ thực hành {code.toUpperCase()}</h2>
          <p><strong>Bản đào tạo v{skill.version} · Chưa nghiệm thu</strong></p>
          <p>Chỉ dùng dữ liệu giả lập được phép. Không tải hồ sơ thật lên AI. Kiểm tra từng dữ kiện trước khi dùng.</p>
          {code === 'sk05' && <p>Bản chép chỉ hỗ trợ rà nội dung. Cần xem bản trình bày thực tế để kiểm tra định dạng.</p>}
          <div className="actions">
            <a className="btn" href={'/toolkit/' + code + '-prompt.txt'} download>Tải prompt TXT</a>
            <a className="btn secondary" href={'/toolkit/' + code + '-form.md'} download>Tải biểu mẫu MD</a>
            <a className="btn secondary" href={'/toolkit/' + code + '.zip'} download>Tải Skill ZIP</a>
          </div>
          <Accordion title="Cách dùng tệp đã tải">
            <p>Với ChatGPT Free, mở TXT, điền phiếu theo biểu mẫu rồi dán vào chat mới. Không cần cài ZIP.</p>
            <p>Nếu nền tảng hỗ trợ và đơn vị cho phép, xem README trong ZIP trước khi nhập Skill. Giữ thư mục chứa SKILL.md, không cấp quyền công cụ hoặc hồ sơ. Chưa kiểm tra kích hoạt trên nền tảng của bạn.</p>
          </Accordion>
        </section>
        <section className="reading-card practice"><h2>Quickstart trên ChatGPT</h2><div className="prose"><Content value={intro} /></div><Copy value={skill.prompt} label="Sao chép quickstart nguyên văn" /><Accordion title="Xem prompt nguyên văn"><pre>{skill.prompt}</pre></Accordion></section>
        {sections.map((section, i) => <section className="reading-card" id={section.id} key={section.id}><h2><span className="step">{i + 1}</span>{section.title}</h2><div className="prose"><Content value={section.body} /></div></section>)}
        <Link className="btn" href={'/lab/?skill=' + slug.split('-')[0].toUpperCase()}>Mở phòng thực hành <Icon name="arrow" size={18} /></Link>
      </div>
    </div>
  </>;
}
