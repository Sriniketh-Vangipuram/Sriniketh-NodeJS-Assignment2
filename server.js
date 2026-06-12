const express = require('express');

const exercise1 = require('./exercise1');
const exercise2 = require('./exercise2');
const exercise3 = require('./exercise3');
const exercise4 = require('./exercise4');

const app = express();

app.use(exercise1);
app.use(exercise2);
app.use(exercise3);
app.use(exercise4);

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});