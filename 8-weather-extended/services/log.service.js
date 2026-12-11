import chalk from 'chalk';

const printError = (error) => {
	console.log(chalk.bgRed(' ERROR ') + ' ' + error);
};

const printSuccess = (message) => {
	console.log(chalk.bgGreen(' SUCCESS ') + ' ' + message);
};

const printHelp = (t) => {
	console.log(
		`${chalk.bgCyan(' HELP ')}\n` +
		t.help
	);
};

const printWeather = (res, icon, t) => {
	console.log([
		`${chalk.bgYellow(' WEATHER ')} ${t.weatherInCity(res.name)}`,
		`${icon}  ${res.weather[0].description}`,
		t.temperature(res.main.temp, res.main.feels_like),
		t.humidity(res.main.humidity),
		t.windSpeed(res.wind.speed),
	].join('\n'));
};

export { printError, printSuccess, printHelp, printWeather };