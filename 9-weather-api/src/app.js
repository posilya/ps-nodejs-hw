import express from 'express';

const app = express();

app.use((req, res) => res.end('Hello, World!'));

app.listen(3000);
