import { createRoot } from 'react-dom/client';
import App from '../src/App';
export function mount(el: Element) { createRoot(el).render(<App />); }
