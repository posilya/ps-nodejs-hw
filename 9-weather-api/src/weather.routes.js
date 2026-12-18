import { Router } from 'express';
import { getWeather } from './weather.service.js';

const router = Router();
export default router;

router.get('/city/:city', async (req, res, next) => {
    try {
        const city = req.params.city;
        const lang = req.query.lang ?? 'ru';

        const weather = await getWeather(city, { lang });
        res.json(weather).end();
    } catch (err) {
        next(err);
    }
});
