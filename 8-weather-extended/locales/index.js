import ru from './ru.js';
import en from './en.js';

const locales = { ru, en };

const SUPPORTED_LANGS = Object.keys(locales);
const getLocale = (lang) => locales[lang] ?? ru;
const isSupportedLang = (lang) => SUPPORTED_LANGS.includes(lang);

export { getLocale, isSupportedLang, SUPPORTED_LANGS };
