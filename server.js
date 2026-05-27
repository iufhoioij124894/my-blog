const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// 訪問者のIPアドレスを調べる関数
function getClientIp(req) {
    const forwarded = req.headers['x-forwarded-for'];
    if (forwarded) {
        // Renderなどの環境では、ここにIPアドレスが入ってきます
        return forwarded.split(',')[0].trim();
    }
    // パソコンでテストしている時はここが動きます
    return req.socket.remoteAddress;
}

// ブログのトップページに誰かがアクセスしたときの処理
app.get('/', (req, res) => {
    const ip = getClientIp(req);
    const now = new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });

    // 🔴【重要】ここで訪問者のIPアドレスと日時を記録（ログ出力）します
    console.log(`[アクセス感知] 日時: ${now} | IPアドレス: ${ip}`);

    // 訪問者の画面に表示する文字
    res.send(`
        <h1>無料の自作ブログサイト</h1>
        <p>嫌がらせや誹謗中傷対策のため、訪問者のIPアドレスをログに記録しています。</p>
    `);
});

// サーバーを起動する設定
app.listen(PORT, () => {
    console.log(`ブログのサーバーがポート ${PORT} で立ち上がりました！`);
});