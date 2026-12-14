import { PlatformPicker } from '../../components/platform';
import { PageHeading, SkillCards } from '../../components/catalog';

export default function Skills() {
  return <><PageHeading title="5 AI Skill nghiệp vụ"><p>Cả 5 Skill đều có biểu mẫu. SK04 đang hoàn thiện, tạm khóa prompt và ZIP. Với ChatGPT Free, chỉ cần prompt. Các bản đào tạo chưa nghiệm thu.</p></PageHeading>
    <PlatformPicker /><section className="section"><h2>Chọn nghiệp vụ</h2><SkillCards /></section></>;
}
