'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { categories, resources, type Category, type Locale } from '../data/resources';
import { categoryNames, copy, languageNames } from '../lib/copy';
import { CitySkyline, ResourceIcon } from '../components/Illustrations';
import SignIn from '../components/SignIn';
import VoiceControls from '../components/VoiceControls';

type Theme = 'light' | 'dark';
const languages = ['en', 'sq', 'es'] as const;
const normalize = (value: string) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

function readTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  return theme === 'dark' ? 'dark' : 'light';
}
function subscribeTheme(listener: () => void) {
  window.addEventListener('accesslink-theme-change', listener);
  return () => window.removeEventListener('accesslink-theme-change', listener);
}
function changeTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('accesslink-theme', theme); } catch {}
  window.dispatchEvent(new Event('accesslink-theme-change'));
}

let selectedLanguage: Locale | undefined;
function readLanguage(): Locale {
  if (selectedLanguage) return selectedLanguage;
  try {
    const saved = localStorage.getItem('accesslink-language');
    if (saved === 'sq' || saved === 'es') return saved;
  } catch {}
  return 'en';
}
function subscribeLanguage(listener: () => void) {
  window.addEventListener('accesslink-language-change', listener);
  return () => window.removeEventListener('accesslink-language-change', listener);
}
function changeLanguage(locale: Locale) {
  selectedLanguage = locale;
  try { localStorage.setItem('accesslink-language', locale); } catch {}
  window.dispatchEvent(new Event('accesslink-language-change'));
}
function accessLinkIcon() {
  return (
    <svg viewBox="0 0 48 48" className="brand-icon" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="13" fill="currentColor" />
      <g fill="none" stroke="var(--on-accent)" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 28l6-8" />
        <path d="M21 34l-1.6 1.6a6 6 0 0 1-8.5-8.5l6.1-6.1a6 6 0 0 1 7.2-1" />
        <path d="M27 14l1.6-1.6a6 6 0 0 1 8.5 8.5L31 27a6 6 0 0 1-7.2 1" />
      </g>
    </svg>
  );
}

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const theme = useSyncExternalStore(subscribeTheme, readTheme, (): Theme => 'light');
  const locale = useSyncExternalStore(subscribeLanguage, readLanguage, (): Locale => 'en');
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const t = copy[locale];
  const categoryLabels = categoryNames[locale];
  const query = normalize(search);
  const filtered = resources.filter((resource) => {
    if (category !== 'All' && resource.category !== category) return false;
    if (!query) return true;
    const text = normalize([
      resource.source, resource.category, t[resource.borough === 'citywide' ? 'citywide' : 'online'],
      ...languages.flatMap((language) => [
        resource.name[language], resource.description[language], categoryNames[language][resource.category],
      ]),
    ].join(' '));
    return query.split(/\s+/).every((word) => text.includes(word));
  });

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#main" lang="en">{accessLinkIcon()} AccessLink</a>
          <label className="header-preference language">{t.language}
            <select value={locale} onChange={(event) => changeLanguage(event.target.value as Locale)}>
              {languages.map((language) => <option key={language} lang={language} value={language}>{languageNames[language]}</option>)}
            </select>
          </label>
          <nav aria-label={t.navigation}>
            <a href="#resources">{t.resources}</a><a href="#get-started">{t.start}</a><a href="#sign-in">{t.signin}</a>
          </nav>
          <label className="header-preference theme">{t.theme}
            <select value={theme} onChange={(event) => changeTheme(event.target.value as Theme)}>
              <option value="light">{t.light}</option><option value="dark">{t.dark}</option>
            </select>
          </label>
        </div>
      </header>
      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="page-title">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 id="page-title">{t.title}</h1>
          <p>{t.intro}</p>
          <a href="#resources" className="primary">{t.browse}</a>
          <CitySkyline />
        </section>
        <section id="resources" aria-labelledby="results-heading" className="directory">
          <h2 id="results-heading">{t.directory}</h2>
          <div className="filters">
            <div><label htmlFor="search">{t.search}</label><input id="search" type="search" placeholder={t.placeholder} value={search} onChange={(event) => setSearch(event.target.value)} /></div>
            <div><label htmlFor="category">{t.category}</label>
              <select id="category" value={category} onChange={(event) => setCategory(event.target.value as Category | 'All')}>
                <option value="All">{t.all}</option>
                {categories.map((item) => <option key={item} value={item}>{categoryLabels[item]}</option>)}
              </select>
            </div>
          </div>
          <VoiceControls key={locale} locale={locale} onTranscript={setSearch} results={filtered.map((resource) => ({ name: resource.name[locale], description: resource.description[locale] }))} />
          <p role="status" className="result-count">{t.resultCount(filtered.length)}</p>
          {filtered.length === 0 && <div className="empty"><p>{t.noResults}</p><button type="button" onClick={() => { setSearch(''); setCategory('All'); }}>{t.clear}</button></div>}
          {categories.map((item, index) => {
            const matches = filtered.filter((resource) => resource.category === item);
            if (!matches.length) return null;
            const id = 'category-' + index;
            return <section className="resource-section" key={item} aria-labelledby={id}>
              <h3 id={id} className="resource-heading"><ResourceIcon category={item} /><span>{categoryLabels[item]}</span></h3>
              <div className="cards">{matches.map((resource) => <article className="card" key={resource.id}>
                <p className="meta">{resource.borough === 'citywide' ? t.citywide : t.online}</p>
                <h4>{resource.name[locale]}</h4>
                <p>{resource.description[locale]}</p>
                <div className="resource-links">
                  <a href={resource.url} aria-label={t.sourceFor + ' ' + resource.name[locale] + ': ' + resource.source}>{t.source}: {resource.source}</a>
                  {resource.localizedUrls?.[locale] && <a href={resource.localizedUrls[locale]} hrefLang={locale} aria-label={t.localizedSource + ': ' + resource.name[locale]}>{t.localizedSource}</a>}
                </div>
              </article>)}</div>
            </section>;
          })}
        </section>
        <div className="bottom-grid">
          <section id="get-started" aria-labelledby="start-heading" className="panel">
            <h2 id="start-heading">{t.startTitle}</h2>
            <p>{t.startIntro}</p>
            <div className="help-actions"><a href="tel:311">{t.call311}</a><a href="https://portal.311.nyc.gov/article/?kanumber=KA-03540">{t.visit311}</a></div>
          </section>
          <SignIn locale={locale} />
        </div>
      </main>
      <footer className="wrap footer">{t.disclaimer}</footer>
    </>
  );
}
