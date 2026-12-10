import { useState } from 'react';
import { content } from './content/index.js';
import { site, pathOf } from './site.js';
import { Icon, Logo, WindowsMark } from './components/Icons.jsx';
import { MainMock, ViewerMock, FilesMock, DriveMock, DirectDiagram, AdminMock } from './components/Mockups.jsx';
import { ContactForm } from './components/ContactForm.jsx';

const featureArt = [MainMock, ViewerMock, FilesMock, DriveMock, DirectDiagram, AdminMock];
const trustIcons = ['plug', 'lock', 'link', 'list'];
const whomIcons = ['headset', 'user', 'settings'];
const securityIcons = ['lock', 'shield', 'eye', 'server', 'ban', 'list'];

function Header({ t, lang }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className={`header${open ? ' is-open' : ''}`}>
      <div className="container header-in">
        <a className="brand" href="#top" onClick={close}><Logo /><span>gDesk</span></a>
        <nav className="nav" aria-label={t.nav.menu}>
          <a href="#features" onClick={close}>{t.nav.features}</a>
          <a href="#everything" onClick={close}>{t.nav.everything}</a>
          <a href="#security" onClick={close}>{t.nav.security}</a>
          <a href="#faq" onClick={close}>{t.nav.faq}</a>
          <span className="langs" role="group" aria-label={t.nav.language}>
            {site.languages.map((l) => (
              <a key={l.code} href={pathOf(l.code)} hrefLang={l.code} lang={l.code} title={l.label}
                aria-current={l.code === lang ? 'true' : undefined}>{l.short}</a>
            ))}
          </span>
          <a className="nav-plain" href="#download" onClick={close}>{t.nav.download}</a>
          <a className="btn btn-primary btn-sm" href="#contact" onClick={close}>{t.nav.demo}</a>
        </nav>
        <button className="menu-btn" type="button" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  );
}

function Hero({ t }) {
  return (
    <section className="hero band-dark" id="top">
      <div className="container">
        <div className="hero-text">
          <span className="pill"><i />{t.hero.pill}</span>
          <h1>{t.hero.title1}<br /><span className="grad">{t.hero.title2}</span></h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="actions">
            <a className="btn btn-primary btn-lg" href="#contact">{t.hero.primary}<Icon name="arrow" /></a>
            <a className="btn btn-ghost btn-lg" href="#download"><WindowsMark size={16} />{t.hero.secondary}</a>
          </div>
          <ul className="trust">
            {t.hero.trust.map((text, i) => <li key={i}><Icon name={trustIcons[i]} size={16} />{text}</li>)}
          </ul>
        </div>
        <div className="hero-shot reveal"><ViewerMock /></div>
      </div>
    </section>
  );
}

function Head({ eyebrow, title, lead, center }) {
  return (
    <div className={`head${center ? ' head-center' : ''} reveal`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {lead && <p className="sub">{lead}</p>}
    </div>
  );
}

function Checks({ points }) {
  return (
    <ul className="checks">
      {points.map(([strong, rest], i) => (
        <li key={i}><span className="tick"><Icon name="check" size={14} /></span><span><b>{strong}</b> {rest}</span></li>
      ))}
    </ul>
  );
}

export default function App({ lang }) {
  const t = content[lang];
  return (
    <>
      <a className="skip" href="#content">{t.nav.skip}</a>
      <Header t={t} lang={lang} />
      <main id="content">
        <Hero t={t} />

        <section className="section section-tight" id="for-whom">
          <div className="container">
            <Head title={t.whom.title} center />
            <div className="grid-3">
              {t.whom.items.map((item, i) => (
                <article className="card reveal" key={i}>
                  <span className="card-icon"><Icon name={whomIcons[i]} size={20} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="container">
            <Head eyebrow={t.features.eyebrow} title={t.features.title} lead={t.features.lead} center />
            {t.features.items.map((f, i) => {
              const Art = featureArt[i];
              return (
                <div className={`feature${i % 2 ? ' feature-flip' : ''}`} key={i}>
                  <div className="feature-text reveal">
                    <p className="tag"><span>{String(i + 1).padStart(2, '0')}</span>{f.tag}</p>
                    <h3>{f.title}</h3>
                    <p className="sub">{f.text}</p>
                    <Checks points={f.points} />
                  </div>
                  <div className="feature-art reveal"><Art /></div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section section-alt" id="everything">
          <div className="container">
            <Head eyebrow={t.everything.eyebrow} title={t.everything.title} lead={t.everything.lead} center />
            <div className="grid-3">
              {t.everything.cards.map((card, i) => (
                <article className="card reveal" key={i}>
                  <h3>{card.title}</h3>
                  <ul className="dots">{card.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section band-dark band-glow" id="security">
          <div className="container">
            <Head eyebrow={t.security.eyebrow} title={t.security.title} lead={t.security.lead} center />
            <div className="grid-3">
              {t.security.items.map((item, i) => (
                <article className="card card-dark reveal" key={i}>
                  <span className="card-icon"><Icon name={securityIcons[i]} size={20} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="container">
            <Head eyebrow={t.steps.eyebrow} title={t.steps.title} center />
            <div className="grid-3">
              {t.steps.items.map((item, i) => (
                <article className="card step reveal" key={i}>
                  <span className="step-n grad">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="download">
          <div className="container">
            <div className="download reveal">
              <div className="download-main">
                <p className="eyebrow">{t.download.eyebrow}</p>
                <h2>{t.download.title}</h2>
                <p className="sub">{t.download.lead}</p>
                <a className="btn btn-primary btn-lg" href={site.downloadUrl} download>
                  <Icon name="download" />{t.download.button}
                </a>
                <p className="download-file"><WindowsMark size={14} />{t.download.file}</p>
              </div>
              <div className="download-side">
                <h3>{t.download.needTitle}</h3>
                <ul className="checks">
                  {t.download.needs.map((n, i) => (
                    <li key={i}><span className="tick"><Icon name="check" size={14} /></span><span>{n}</span></li>
                  ))}
                </ul>
                <p className="note">{t.download.note}</p>
                <p className="note">{t.download.noServer} <a href="#contact">{t.download.noServerLink}</a>.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="container faq">
            <div className="head reveal">
              <p className="eyebrow">{t.faq.eyebrow}</p>
              <h2>{t.faq.title}</h2>
              <p className="sub">{t.faq.lead[0]}<a href="#contact">{t.faq.lead[1]}</a>{t.faq.lead[2]}</p>
            </div>
            <div className="faq-list">
              {t.faq.items.map((item, i) => (
                <details className="reveal" key={i}>
                  <summary>{item.q}<Icon name="plus" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact band-dark band-glow" id="contact">
          <div className="container contact-in">
            <div className="head reveal">
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h2>{t.contact.title}</h2>
              <p className="sub">{t.contact.lead}</p>
            </div>
            <ContactForm t={t.contact.form} lang={lang} />
          </div>
        </section>
      </main>

      <footer className="footer band-dark">
        <div className="container footer-in">
          <div>
            <a className="brand" href="#top"><Logo /><span>gDesk</span></a>
            <p>{t.footer.tagline}</p>
          </div>
          <nav aria-label={t.nav.footer}>
            <a href="#features">{t.nav.features}</a>
            <a href="#everything">{t.nav.everything}</a>
            <a href="#security">{t.nav.security}</a>
            <a href="#faq">{t.nav.faq}</a>
            <a href="#download">{t.nav.download}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
        </div>
        <div className="container footer-legal">© {new Date().getFullYear()} gDesk</div>
      </footer>
    </>
  );
}
