const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello mckv');
});

// Listen on all IPv4 addresses
app.listen(4000, '0.0.0.0', () => {
    console.log("Server started on all interfaces");
});
