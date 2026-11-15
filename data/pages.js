import { servicePages } from './services';
import { extraPages } from './extra';
import { guidePages } from './guides';
export const pages = [...servicePages, ...extraPages, ...guidePages];
export const getPage = (slug) => pages.find((p) => p.slug === slug) || null;
