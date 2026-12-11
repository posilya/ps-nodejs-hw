#!/usr/bin/env node
import { getArgs } from './helpers/args.js';
import { getLocale, isSupportedLang, SUPPORTED_LANGS } from './locales/index.js';
import { getWeather, getIcon } from './services/api.service.js';
import { printHelp, printSuccess, printError, printWeather } from './services/log.service.js';
import { saveKeyValue, TOKEN_DICTIONARY, getKeyValue } from './services/storage.service.js';

const setLang = async (lang, t) => {
	if (!lang.length) {
		printError(t.langNotPassed);
		return;
	}
	try {
		if (!isSupportedLang(lang)) {
			printError(t.langNotSupported(lang, SUPPORTED_LANGS));
			return;
		}
		await saveKeyValue(TOKEN_DICTIONARY.lang, lang);
		printSuccess(t.langSaved);
	} catch (e) {
		printError(e.message);
	}
}

const saveToken = async (token, t) => {
	if (!token.length) {
		printError(t.tokenNotPassed);
		return;
	}
	try {
		await saveKeyValue(TOKEN_DICTIONARY.token, token);
		printSuccess(t.tokenSaved);
	} catch (e) {
		printError(e.message);
	}
}

const saveCities = async (cities, t) => {
	if (!cities.length) {
		printError(t.citiesNotPassed);
		return;
	}
	try {
		await saveKeyValue(TOKEN_DICTIONARY.cities, cities.split(','));
		printSuccess(t.citiesSaved);
	} catch (e) {
		printError(e.message);
	}
}

const getForecast = async (t) => {
	try {
		const cities = process.env.CITIES?.split(',') ?? await getKeyValue(TOKEN_DICTIONARY.cities);
		if (!cities.length) {
			printError(t.citiesNotSet);
			return;
		}
		for (const city of cities) {
			try {
				const weather = await getWeather(
					city,
					await getKeyValue(TOKEN_DICTIONARY.lang),
					t
				);
				printWeather(weather, getIcon(weather.weather[0].icon), t);	
			} catch (e) {
				if (e?.response?.status == 404) {
					printError(t.citySetIncorrect(city));
				} else if (e?.response?.status == 401) {
					printError(t.tokenSetIncorrect);
				} else {
					printError(e.message);
				}
			}
		}
	} catch (e) {
		printError(e.message);
	}
}

const initCLI = async () => {
	const args = getArgs(process.argv);
	let lang = args.l ?? await getKeyValue(TOKEN_DICTIONARY.lang) ?? 'ru';
	if (!isSupportedLang(lang)) lang = 'ru';
	const t = getLocale(lang);


	if (args.l) {
		return setLang(args.l, t);
	}
	if (args.h) {
		return printHelp(t);
	}
	if (args.s) {
		return saveCities(args.s, t);
	}
	if (args.t) {
		return saveToken(args.t, t);
	}
	return getForecast(t);
};

initCLI();