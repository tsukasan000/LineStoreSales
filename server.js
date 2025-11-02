const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const config = require('./js/config.js');

const app = express();
app.use(cors());
app.use(express.static('.'));

app.get('/api/sales', async (req, res) => {
    try {
        const response = await fetch(
            `https://api.line.me/v2/bot/message/creator/${config.CREATOR_ID}/sales`,
            {
                headers: {
                    'Authorization': `Bearer ${config.API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`サーバーが起動しました: http://localhost:${PORT}`);
});