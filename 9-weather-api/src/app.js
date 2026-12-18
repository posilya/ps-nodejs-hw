import express from 'express';
import router from './weather.routes.js';

const app = express();
export default app;

app.use(router);
app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message }).end(); // TODO нормальная обработка ошибок
});
