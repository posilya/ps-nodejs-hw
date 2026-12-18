import express from 'express';
import router from './weather.routes.js';

const app = express();
export default app;

app.use(router);
