const paths = {
  scan: 'M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4M3 12h18M8 8h8v8H8z',
  chart: 'M4 4v16h16M8 16v-4m4 4V9m4 7V6',
  book: 'M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14M8 7h8m-8 4h6',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  lab: 'M9 3h6m-5 0v7l-6 8a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-8V3M7 15h10',
  file: 'M6 3h9l4 4v14H6V3Zm8 0v5h5M9 12h7m-7 4h7',
  shield: 'M12 22s8-3 8-9V5l-8-3-8 3v8c0 6 8 9 8 9Zm-4-10 3 3 5-6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  check: 'm5 12 4 4L19 6',
  moon: 'M20 15a8.5 8.5 0 0 1-11-11A9 9 0 1 0 20 15Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2m12-5a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  copy: 'M9 8h11v13H9V8Zm-4 8H4V3h11v1',
  info: 'M12 11v5m0-8h.01m9 4a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
};

export type IconName = keyof typeof paths;
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" opacity=".12" stroke="none" /><path d={paths[name]} /></svg>;
}
