"use client";

import { type FormEvent, useRef, useState } from "react";
import { CopyButton } from "./copy-button";

const fields = [
  { key: "sender", label: "Đơn vị gửi", hint: "Ví dụ: Đơn vị A (hư cấu)" },
  { key: "recipient", label: "Đối tượng nhận", hint: "Ví dụ: Tổ B (hư cấu)" },
  { key: "purpose", label: "Mục đích", hint: "Ví dụ: Tổng hợp tiến độ" },
  { key: "request", label: "Việc đề nghị", hint: "Ví dụ: Cung cấp bảng tiến độ số hóa" },
  { key: "facts", label: "Dữ kiện nguồn", hint: "Ghi các thông tin đã có trong nguồn giả lập." },
  { key: "details", label: "Kỳ, hạn, kênh, tài liệu kèm hoặc mẫu được duyệt", hint: "Chỉ ghi thông tin đã có.", optional: true },
  { key: "basis", label: "Căn cứ đã xác minh", hint: "Số hiệu, điều khoản, URL, ngày kiểm tra, hiệu lực, phạm vi và xác nhận của người phụ trách.", optional: true },
] as const;

type Field = (typeof fields)[number]["key"];
const empty: Record<Field, string> = {
  sender: "", recipient: "", purpose: "", request: "", facts: "", details: "", basis: "",
};
// Based on the training scenario in SK01 examples/demo.md.
const example: typeof empty = {
  sender: "Đơn vị A (hư cấu)", recipient: "Tổ B (hư cấu)", purpose: "Tổng hợp tiến độ số hóa",
  request: "Đề nghị gửi bảng tiến độ số hóa",
  facts: "Đơn vị A cần Tổ B cung cấp bảng tiến độ số hóa kỳ 01–07/12/2026 trước 16:00 ngày 10/12/2026.",
  details: "Kỳ 01–07/12/2026; hạn 16:00 ngày 10/12/2026; kênh nhận và tài liệu kèm chưa xác định.",
  basis: "",
};

export function LabForm({ instructions }: { instructions: string }) {
  const [values, setValues] = useState(empty);
  const [dataType, setDataType] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  const form = useRef<HTMLFormElement>(null);

  function update() {
    setPrompt("");
    setErrors([]);
    setStatus("");
  }

  function populate(useExample: boolean) {
    update();
    setValues(useExample ? example : empty);
    setDataType(useExample ? "Giả lập" : "");
    setConfirmed(false);
    setStatus(useExample ? "Đã nạp ví dụ giả lập. Hãy xác nhận quyền sử dụng dữ liệu." : "Đã xóa biểu mẫu.");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing = [
      ...(!dataType ? ["data-type"] : []),
      ...(!confirmed ? ["confirm"] : []),
      ...fields.filter((field) => !("optional" in field) && !values[field.key].trim()).map((field) => field.key),
    ];
    setErrors(missing);
    if (missing.length) {
      setStatus("");
      form.current?.querySelector<HTMLElement>("#" + missing[0])?.focus();
      return;
    }
    const formText = [
      "Loại dữ liệu/quyền sử dụng: " + dataType + ". Người dùng xác nhận được phép dùng trong đào tạo.",
      ...fields.map(({ key, label }) => label + ": " + (values[key].trim() || "Chưa xác định")),
    ].join("\n");
    setPrompt(instructions + "\n\n## Phiếu nhập\n" + formText);
    setStatus("Đã tạo Prompt. Bạn có thể xem trước và sao chép.");
    preview.current?.focus();
  }

  return (
    <div className="lab-grid">
      <form className="panel" ref={form} autoComplete="off" noValidate onSubmit={submit}>
        <h2>Dữ liệu đầu vào</h2>
        <div className="actions form-actions">
          <button type="button" className="button secondary" onClick={() => populate(true)}>Nạp ví dụ</button>
          <button type="button" className="button secondary" onClick={() => populate(false)}>Xóa biểu mẫu</button>
        </div>
        <div className="field">
          <label htmlFor="data-type">Loại dữ liệu *</label>
          <select id="data-type" required value={dataType} aria-invalid={errors.includes("data-type")}
            onChange={(event) => { update(); setDataType(event.target.value); setConfirmed(false); }}>
            <option value="">Chọn loại dữ liệu</option>
            <option>Giả lập</option>
            <option>Công khai được phép</option>
          </select>
        </div>
        <label className="checkbox" htmlFor="confirm">
          <input id="confirm" type="checkbox" required checked={confirmed} aria-invalid={errors.includes("confirm")}
            onChange={(event) => { update(); setConfirmed(event.target.checked); }} />
          Tôi xác nhận có quyền dùng dữ liệu này trong đào tạo. *
        </label>
        {fields.map((field) => {
          const { key, label, hint } = field;
          const optional = "optional" in field;
          return (
            <div className="field" key={key}>
              <label htmlFor={key}>{label} {optional ? "(tùy chọn)" : "*"}</label>
              <small id={key + "-hint"}>{hint}</small>
              <textarea id={key} value={values[key]} rows={key === "facts" ? 4 : 2} maxLength={4000}
                aria-describedby={key + "-hint"} required={!optional} aria-invalid={errors.includes(key)}
                onChange={(event) => { update(); setValues({ ...values, [key]: event.target.value }); }} />
            </div>
          );
        })}
        {errors.length > 0 && <p className="error" role="alert">Hãy điền các trường bắt buộc còn trống và xác nhận quyền dùng dữ liệu.</p>}
        <button type="submit" className="button solid">Tạo Prompt</button>
        <p role="status">{status}</p>
      </form>
      <section className="panel preview" aria-labelledby="preview-title">
        <h2 id="preview-title">Xem trước Prompt</h2>
        <p>Đọc lại toàn bộ nội dung trước khi sao chép. Dữ liệu biểu mẫu chỉ tồn tại trong phiên mở trang.</p>
        <label className="sr-only" htmlFor="prompt-preview">Prompt đã tạo</label>
        <textarea ref={preview} id="prompt-preview" readOnly value={prompt} rows={14}
          placeholder="Prompt sẽ hiện ở đây sau khi bạn điền thông tin và chọn Tạo Prompt." />
        {prompt && <CopyButton text={prompt} />}
        <p>Tự dán Prompt vào nền tảng được phép sử dụng.</p>
        <div className="actions">
          <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" className="button secondary">Mở ChatGPT ↗</a>
          <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer" className="button secondary">Mở Gemini ↗</a>
        </div>
      </section>
    </div>
  );
}
