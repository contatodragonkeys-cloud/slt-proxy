// Arquivo: steam-slt-proxy.js
const express = require('express');
const app = express();
app.use(express.json());

// Configurações
const PORT = 80;
const HOST = '127.0.0.1';

// Mock do Steam API: Resposta padrão que a Steam espera quando uma key é ativada
const MOCK_RESPONSE = {
    eresult: 1,
    appid: 0,                       // Vou ser preenchido depois
    message: "Produto ativado com sucesso",
    receipt: {
        result: 1,
        revocation_appid: 0,
        purchase_time: Math.floor(Date.now() / 1000),
        orderid: `DL-${Math.floor(Math.random() * 1000000)}`,
        gameid: "app0"
    }
};

// Essa é a rota que a Steam usa para ativar uma key
// Você deve subir em localhost:80
app.post(/^\/registerkey$|^\/api\/sale\/registerkey$/i, (req, res) => {
    const key = req.body.key || req.body?.params?.key;
    console.log(`[+] Key recebida: ${key}`);

    if (key && key.includes('-')) {
        // Aqui você tem que trocar o appid e nome do jogo
        // Pega da sua base ou define um fixo por enquanto
        MOCK_RESPONSE.appid = 480; // AppID do Spacewar (válido para teste)
        MOCK_RESPONSE.receipt.gameid = '480';
        MOCK_RESPONSE.receipt.game_name = 'Fake Game Chinese Pack';
        res.status(200).json(MOCK_RESPONSE);
    } else {
        console.log('[-] Key inválida detectada.');
        res.status(200).json({ eresult: 14, message: "Código de produto inválido." });
    }
});

// outra rota que a steam pode usar
app.post(/registerkey/, (req, res) => {
    const resp = MOCK_RESPONSE;
    const key = req.body?.key;
    if (key && key.includes('-')) {
        resp.appid = 480;
        resp.receipt.gameid = '480';
        resp.receipt.game_name = 'Fake Game Chinese Pack';
        res.status(200).json(resp);
    } else {
        res.status(200).json({ eresult: 14, message: "Código de produto inválido." });
    }
});

app.listen(PORT, HOST, () => {
    console.log('[✅] Proxy SLT-SteamFN rodando em http://127.0.0.1');
    console.log('[📌] Interceptando ativações de chaves...');
    console.log('[🔑] Digite qualquer key com formato XXXXX-XXXXX-XXXXX-XXXXX.');
});
