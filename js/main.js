document.addEventListener("DOMContentLoaded", function(event) {
    // LINE Creators Market APIの設定
    const API_KEY = "YOUR_API_KEY"; // LINEのAPI keyを設定してください
    const CREATOR_ID = "YOUR_CREATOR_ID"; // クリエイターIDを設定

    // 売上データを取得する関数
    async function fetchSalesData() {
        try {
            const response = await fetch(`https://api.line.me/v2/bot/message/creator/${CREATOR_ID}/sales`, {
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json'
                }
            });
            const data = await response.json();
            displaySalesData(data);
        } catch (error) {
            console.error('データの取得に失敗しました:', error);
        }
    }

    // 売上データを表示する関数
    function displaySalesData(data) {
        const contents = document.getElementsByClassName("contents")[0];
        let html = '<table class="sales-table">';
        html += '<tr><th>スタンプ名</th><th>売上数</th><th>売上金額</th></tr>';
        
        data.sales.forEach(item => {
            html += `
                <tr>
                    <td>${item.sticker_name}</td>
                    <td>${item.sales_count}</td>
                    <td>${item.sales_amount}円</td>
                </tr>
            `;
        });
        
        html += '</table>';
        contents.innerHTML = html;
    }

    // データ取得を実行
    fetchSalesData();
});