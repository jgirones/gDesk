import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { content } from './content/index.js';
export { site, pathOf } from './site.js';

export function render(lang) {
  return renderToString(<App lang={lang} />);
}
