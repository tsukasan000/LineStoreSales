import config from './config.js';

document.addEventListener("DOMContentLoaded", function(event) {
    // LINE Creators Market APIの設定
    const API_KEY = config.API_KEY;
    const CREATOR_ID = config.CREATOR_ID;

    // 売上データを取得する関数
    async function fetchSalesData() {
        try {
            const response = await fetch('http://localhost:3000/api/sales');
            const data = await response.json();
            
            console.log('APIレスポンスの状態:', {
                status: response.status,
                data: data
            });
            
            if (data.error) {
                throw new Error(data.error);
            }
            
            // データが空の場合の処理
            if (!data || (Array.isArray(data) && data.length === 0)) {
                const contents = document.getElementsByClassName("contents")[0];
                contents.innerHTML = '<p>売上データが存在しません。</p>';
                return;
            }
            
            displaySalesData(data.items || data.sales || data);
        } catch (error) {
            console.error('データ取得エラーの詳細:', error);
            const contents = document.getElementsByClassName("contents")[0];
            contents.innerHTML = `
                <div class="error-message">
                    <p>エラーが発生しました: ${error.message}</p>
                    <p>考えられる原因:</p>
                    <ul>
                        <li>クリエイターIDが正しくない</li>
                        <li>APIキーが無効</li>
                        <li>データが存在しない</li>
                    </ul>
                </div>
            `;
        }
    }

    // 売上データを表示する関数
    function displaySalesData(data) {
        const contents = document.getElementsByClassName("contents")[0];
        let html = '<table class="sales-table">';
        html += '<tr><th>スタンプ名</th><th>売上数</th><th>売上金額</th></tr>';
        
        // データが存在するか確認
        if (!data || !Array.isArray(data)) {
            contents.innerHTML = '<p>データが取得できませんでした。</p>';
            console.log('受信したデータ:', data);
            return;
        }
        
        data.forEach(item => {
            html += `
                <tr>
                    <td>${item.title || '不明'}</td>
                    <td>${item.sales_count || 0}</td>
                    <td>${item.sales_amount || 0}円</td>
                </tr>
            `;
        });
        
        html += '</table>';
        contents.innerHTML = html;
    }

    // データ取得を実行
    fetchSalesData();
});