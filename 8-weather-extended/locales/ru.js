export default {
    help: [
        'Без параметров - вывод погоды',
        '-l [LANG] для установки языка',
		'-s [CITY1,CITY2,...] для установки городов',
		'-h для вывода помощи',
		'-t [API_KEY] для сохранения токена',
    ].join('\n'),
    langNotPassed: 'Не передан язык',
    langNotSupported: (lang, supportedLangs) =>
        `Язык ${lang} не поддерживается. \n` +
        `Поддерживаемые языки: ${supportedLangs.join(', ')}`,
    langSaved: 'Язык сохранён',
    tokenNotPassed: 'Не передан токен',
    tokenSaved: 'Токен сохранён',
    tokenNotSet: 'Не задан ключ API, задайте его через команду -t [API_KEY]',
    citiesNotPassed: 'Не передан список городов, разделённых через запятую',
    citiesSaved: 'Города сохранёны',
    citiesNotSet: 'Не задан список городов, задайте его через команду -s [CITY1,CITY2,...]',
    citySetIncorrect: (city) => `Неверно указан город ${city}`,
    tokenSetIncorrect: 'Неверно указан токен',
    weatherInCity: (city) => `Погода в городе ${city}`,
    temperature: (temp, feelsLike) => `Температура: ${temp} (ощущается как ${feelsLike})`,
    humidity: (humidity) => `Влажность: ${humidity}%`,
    windSpeed: (speed) => `Скорость ветра: ${speed}`,
};
