import config from './config.js';

export async function getWeather(city, { lang = 'ru '} = { }) {
    const token = config.token;
    if (token === undefined) throw new Error('В .env не указан TOKEN.');

    const response = await fetch(
        'https://api.openweathermap.org/data/2.5/weather?' +
        `q=${city}&` +
        `appid=${token}&` +
        `lang=${lang}&` +
        'units=metric'
    );
    if (response.status === 404) throw new Error('Данный город не существует.');
    if (!response.ok) throw new Error('Не удалось получить погоду');

    return response.json();

}