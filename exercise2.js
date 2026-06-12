const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.get('/api/exercise2', (req, res) => {
    const filePath = path.join(__dirname, 'lib', 'users.txt');
    const data = fs.readFileSync(filePath, 'utf8');

    const lines = data.trim().split('\n');

    let html = '<table border="1">';

    const headers = lines[0].split('|').map(h => h.trim());

    html += '<tr>';
    headers.forEach(h => html += `<th>${h}</th>`);
    html += '</tr>';

    for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split('|').map(c => c.trim());

        html += '<tr>';
        cols.forEach(c => html += `<td>${c}</td>`);
        html += '</tr>';
    }

    html += '</table>';

    res.status(200).type('html').send(html);
});

module.exports = app;