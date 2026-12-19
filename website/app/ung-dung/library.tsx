'use client';

import { workspaceHref } from '../../lib/workspace/links';
import Workbench from './workbench';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../components/icon';
import type { Application } from './catalog';
import styles from './library.module.css';

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

function matches(item: Application, query: string) {
  const text = normalize([item.id, item.title, item.group, item.description, item.goal, item.data, ...item.steps,
    item.lesson?.title, item.skill?.code, item.skill?.exercise?.label].join(' '));
  return query.split(' ').every(term => text.includes(term));
}

function WorkCard({ item, open }: { item: Application; open: () => void }) {
  const { lesson, skill } = item;
  return <article id={lesson?.code ?? skill?.code ?? item.id} data-app={item.id} className={'card ' + styles.card}>
    <div className={styles.meta}>
      <span className="icon-tile"><Icon name={item.icon} /></span>
      {item.id} · {item.group}
    </div>
    <span className={styles.tag}>{item.status}</span>
    <h2>{item.title}</h2>
    <p>{item.description}</p>
    <details>
      <summary>Cách làm và kiểm chứng<span className={styles.sr}> {item.title}</span></summary>
      <h3>Mục tiêu</h3><p>{item.goal}</p>
      <h3>Chuẩn bị</h3><p>{item.data}</p>
      <h3>Các bước</h3><ol>{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <h3>Giới hạn</h3><p>{item.limit}</p>
      <h3>Kiểm chứng</h3><ul>{item.checks.map(check => <li key={check}>{check}</li>)}</ul>
      <h3>Dữ liệu giả lập</h3><p className={styles.sample}>{item.sample}</p>
      <h3>Khung đầu ra</h3><p>{item.output}</p>
      {skill?.exercise && <>
        <h3>{skill.code} · {skill.exercise.label}</h3>
        <p>{skill.exercise.hint}</p>
        <Link href={'/lab/?' + skill.exercise.query}>{skill.code === 'SK04' ? 'Tự đối chiếu B04 trên biểu mẫu' : 'Luyện ' + skill.code + ' với ' + lesson?.code} <Icon name="arrow" size={16} /></Link>
      </>}
    </details>
    <div className={styles.actions}>
      {workspaceHref(item.id) && <Link href={workspaceHref(item.id)!}>Thực hành trực tiếp (mẫu liên quan)</Link>}
      <button type="button" className="btn" onClick={open}>{item.status === 'Đang phát triển' ? 'Tự đối chiếu' : 'Tạo prompt'}<span className={styles.sr}> {item.id}</span></button>
      {lesson ? <>
        <Link href={'/lab/?' + lesson.query}>Thực hành {lesson.code}</Link>
        <Link href={'/learn/' + lesson.slug}>Học {lesson.code}</Link>
        {skill && <Link href={'/skills/' + skill.slug}>{skill.code}</Link>}
      </> : skill ? <>
        <span>Chỉ hướng dẫn</span>
        <Link className="btn secondary" href={'/skills/' + skill.slug}>Đọc {skill.code}</Link>
      </> : null}
    </div>
  </article>;
}

export default function Library({ items }: { items: Application[] }) {
  // The static page can be visible before React attaches filter handlers.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [active, select] = useState<Application | null>(null);
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState('');
  const [status, setStatus] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const groups = [...new Set(items.map(item => item.group))];
  const query = normalize(search);
  const results = items.filter(item => (!group || item.group === group) && (!status || item.status === status) &&
    (!search.trim() || (query && matches(item, query))));

  function reset() {
    setSearch('');
    setGroup('');
    setStatus('');
    input.current?.focus();
  }

  return <>
    {active && <Workbench item={active} close={() => select(null)} />}
    <div role="search" className={'card ' + styles.filters}>
      <label>Tìm theo công việc
        <input ref={input} type="search" disabled={!ready} placeholder="Ví dụ: công văn, SK02" autoComplete="off"
          value={search} onChange={event => setSearch(event.target.value)} />
      </label>
      <label>Nhóm công việc
        <select disabled={!ready} value={group} onChange={event => setGroup(event.target.value)}>
          <option value="">Tất cả nhóm</option>
          {groups.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label>Hình thức
        <select disabled={!ready} value={status} onChange={event => setStatus(event.target.value)}>
          <option value="">Tất cả hình thức</option>
          {['Có Skill hỗ trợ','Hướng dẫn','Đang phát triển'].map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <button type="button" disabled={!ready} className="btn secondary" onClick={reset}>Xóa bộ lọc</button>
    </div>
    <p role="status" aria-atomic="true">{results.length
      ? results.length + ' ứng dụng' + (group ? ' · ' + group : '')
      : 'Không tìm thấy ứng dụng. Thử từ khóa ngắn hơn hoặc xóa bộ lọc.'}</p>
    <div className={styles.grid}>
      {results.map(item => <WorkCard key={item.id} item={item} open={() => select(item)} />)}
    </div>
  </>;
}
