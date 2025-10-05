const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

// Folderi public për CSS, JS dhe imazhe
app.use(express.static(path.join(__dirname, 'public')));

// Ruter për faqen kryesore
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
