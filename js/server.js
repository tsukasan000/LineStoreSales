const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const config = require('./js/config.js');

const app = express();
app.use(cors());
app.use(express.static('.'));

app.get('/api/sales', async (req, res) => {
    try {
        const apiUrl = `https://api.line.me/v2/bot/message/creator/${config.CREATOR_ID}/sales`;
        console.log('リクエストURL:', apiUrl);
        
        const response = await fetch(apiUrl, {
            headers: {
                'Authorization': `Bearer ${config.API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        // HTTPステータスコードとレスポンスの詳細を確認
        console.log('HTTPステータスコード:', response.status);
        const data = await response.json();
        console.log('APIレスポンス:', data);

        // エラーの詳細な判定
        if (response.status === 404) {
            res.status(404).json({ error: 'クリエイターIDが見つかりません' });
            return;
        }
        if (response.status === 401) {
            res.status(401).json({ error: 'APIキーが無効です' });
            return;
        }
        
        res.json(data);
    } catch (error) {
        console.error('詳細なエラー:', error);
        res.status(500).json({ 
            error: error.message,
            details: '詳細はサーバーのコンソールを確認してください'
        });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`サーバーが起動しました: http://localhost:${PORT}`);
});