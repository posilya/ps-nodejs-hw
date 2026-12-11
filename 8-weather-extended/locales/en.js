export default {
    help: [
        'Without parameters - printing weather',
		'-s [CITY1,CITY2,...] for setting up cities',
		'-h for print help',
		'-t [API_KEY] for save token',
    ].join('\n'),
    langNotPassed: 'The language has not been passed',
    langNotSupported: (lang, supportedLangs) =>
        `Language ${lang} is not supported. \n` +
        `Supported languages: ${supportedLangs.join(', ')}`,
    langSaved: 'Language saved',
    tokenNotPassed: 'Не передан токен',
    tokenSaved: 'Token has not been passed',
    tokenNotSet: 'The API key has not been set; set it via the command -t [API_KEY]',
    citiesNotPassed: 'The list of cities separated by commas has not been provided',
    citiesSaved: 'Cities saved',
    citySetIncorrect: (city) => `The city of ${city} is indicated incorrectly`,
    tokenSetIncorrect: 'The token is incorrect',
    weatherInCity: (city) => `The weather in the city of ${city}`,
    temperature: (temp, feelsLike) => `Temperature: ${temp} (feels like ${feelsLike})`,
    humidity: (humidity) => `Humidity: ${humidity}%`,
    windSpeed: (speed) => `Wind speed: ${speed}`,
};
