const express = require('express');
const app = express();
const port = 3000;


// home route
app.get('/', (req, res) => {
    res.send('Hello World!');
});


// API route
app.get('/api', (req, res) => {
    res.json({ message: 'Hello from the API!' });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
