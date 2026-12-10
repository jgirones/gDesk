import { hydrateRoot, createRoot } from 'react-dom/client';
import '@fontsource/google-sans/latin-400.css';
import '@fontsource/google-sans/latin-500.css';
import '@fontsource/google-sans/latin-600.css';
import '@fontsource/google-sans/latin-700.css';
import '@fontsource/google-sans/latin-ext-400.css';
import '@fontsource/google-sans/latin-ext-500.css';
import '@fontsource/google-sans/latin-ext-600.css';
import '@fontsource/google-sans/latin-ext-700.css';
import './styles.css';
import './mockups.css';
import App from './App.jsx';
import { site } from './site.js';

const first = location.pathname.split('/')[1];
const lang = site.languages.some((l) => l.code === first) ? first : site.languages[0].code;
const root = document.getElementById('root');

if (root.firstElementChild) hydrateRoot(root, <App lang={lang} />);
else createRoot(root).render(<App lang={lang} />); // `npm run dev`: nothing was rendered beforehand

// Sections fade in as they are reached. Without scripts everything is simply visible.
function reveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('anim');
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      seen.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((item) => seen.observe(item));
}
requestAnimationFrame(reveal);
