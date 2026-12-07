'use client';

import { useState, useSyncExternalStore } from 'react';
import { categories, resources, sourcesChecked, type Category } from '../data/resources';
import SignIn from '../components/SignIn';
import VoiceControls from '../components/VoiceControls';

type Theme = 'system' | 'light' | 'dark';

const normalize = (value: string) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

function readTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  return theme === 'dark' || theme === 'light' ? theme : 'system';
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

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const theme = useSyncExternalStore(subscribeTheme, readTheme, (): Theme => 'system');
  const query = normalize(search);
  const filtered = resources.filter((resource) =>
    (category === 'All' || resource.category === category) &&
    query.split(/\s+/).every((word) =>
      normalize([resource.name, resource.category, resource.borough, resource.description, resource.source].join(' ')).includes(word),
    ),
  );

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#main"><span aria-hidden="true">+</span> AccessLink</a>
          <nav aria-label="Main navigation"><a href="#resources">Resources</a><a href="#sources">Sources</a><a href="#sign-in">Sign in</a></nav>
          <label className="theme">Theme
            <select value={theme} onChange={(event) => {
              changeTheme(event.target.value as Theme);
            }}>
              <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
            </select>
          </label>
        </div>
      </header>
      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="page-title">
          <p className="eyebrow">New York City resource guide</p>
          <h1 id="page-title">Find help in New York City</h1>
          <p>Explore official resources for jobs, health care, legal help, English classes, and everyday needs. No account required.</p>
          <a href="#resources" className="primary">Browse resources</a>
        </section>
        <section id="resources" aria-labelledby="results-heading" className="directory">
          <h2 id="results-heading">Resource directory</h2>
          <div className="filters">
            <div><label htmlFor="search">Search resources</label><input id="search" type="search" placeholder="Try résumé, food, or English" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
            <div><label htmlFor="category">Category</label>
              <select id="category" value={category} onChange={(event) => setCategory(event.target.value as Category | 'All')}>
                <option value="All">All categories</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
          <VoiceControls onTranscript={setSearch} results={filtered} />
          <p role="status" className="result-count">{filtered.length} {filtered.length === 1 ? 'resource' : 'resources'} found</p>
          {filtered.length === 0 && <div className="empty"><p>No resources match. Try fewer words or clear your filters.</p><button type="button" onClick={() => {setSearch('');setCategory('All');}}>Clear filters</button></div>}
          {categories.map((item) => {
            const matches = filtered.filter((resource) => resource.category === item);
            if (!matches.length) return null;
            const id = 'category-' + categories.indexOf(item);
            return <section className="resource-section" key={item} aria-labelledby={id}>
              <h3 id={id}>{item}</h3>
              <div className="cards">{matches.map((resource) => <article className="card" key={resource.id}>
                <p className="meta">{resource.borough}</p><h4>{resource.name}</h4>
                <p>{resource.description}</p>
                <a href={resource.url} aria-label={`Official source for ${resource.name}: ${resource.source}`}>Official source: {resource.source}</a>
              </article>)}</div>
            </section>;
          })}
        </section>
        <div className="bottom-grid">
          <section id="sources" aria-labelledby="sources-heading" className="panel">
            <h2 id="sources-heading">About our sources</h2>
            <p>Featured listings link to official city or provider pages. Sources checked {sourcesChecked}. Check those pages for current eligibility, hours, and how to apply.</p>
            <p>Explore more on <a href="https://access.nyc.gov/">ACCESS NYC</a> or <a href="https://portal.311.nyc.gov/">NYC311</a>.</p>
          </section>
          <SignIn />
        </div>
      </main>
      <footer className="wrap footer">AccessLink is an independent resource guide, not a City of New York website.</footer>
    </>
  );
}
