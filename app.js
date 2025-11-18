const express = require('express');
const app = express();
const PORT = process.env.PORT || 8082;

app.get('/', (req, res) => res.send('Hello from Node.js Docker App!'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

