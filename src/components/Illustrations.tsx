import type { Category } from '../data/resources';

const illustrations: Record<Category, string> = {
  Employment: 'M4 8h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Zm4 0V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13a22 22 0 0 0 20 0m-10 0v2',
  Healthcare: 'M20.7 5.3a5.2 5.2 0 0 0-7.4 0L12 6.6l-1.3-1.3a5.2 5.2 0 0 0-7.4 7.4L12 21l8.7-8.3a5.2 5.2 0 0 0 0-7.4ZM7 13h3l1-2 2 4 1-2h3',
  Legal: 'M12 3v17m-5 1h10M4 6h16M4 6l-3 7a3 3 0 0 0 6 0L4 6Zm16 0-3 7a3 3 0 0 0 6 0l-3-7Z',
  'Language learning': 'M20 5H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2v4l5-4h9a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2ZM7 10h10m-10 3h6',
  'ID & basic needs': 'M3 13h18l-2 7H5l-2-7Zm2 0 4-7m10 7-4-7m-3 10v2m-4-2v2m8-2v2',
  Housing: 'm2 11 10-8 10 8M5 10v10h14V10m-9 10v-6h4v6',
  Education: 'M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1Zm0 0v14M6 9l3 1m6 0 3-1',
  'City services': 'm3 9 9-5 9 5H3Zm2 1v7m5-7v7m4-7v7m5-7v7M4 18h16m-17 3h18',
};

export function ResourceIcon({ category }: { category: Category }) {
  return <span className="resource-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      <path d={illustrations[category]} />
    </svg>
  </span>;
}

export function CitySkyline() {
  return <svg className="city-illustration" viewBox="0 0 160 118" fill="none" aria-hidden="true" focusable="false">
    <circle cx="105" cy="48" r="36" fill="currentColor" opacity=".12" />
    <path d="M12 104h138M19 103V73h22v30m0-14V59h21v44m0-19V49h16v54m-13-54v-9h10v9m-5-9V23m8 63h13v17m0-12V62h22v41m0-26h24v26m-10-40v14M27 81v8m7-8v8m15-21v9m6-9v9m-6 7v9m6-9v9m13-36v10m5-10v10m-5 8v11m5-11v11m25-16v8m8-8v8m-8 7v8m8-8v8m15-10v8m7-8v8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M24 46h13m-7-4v8m91-20h15m-7.5-4v8" stroke="currentColor" opacity=".6" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}
