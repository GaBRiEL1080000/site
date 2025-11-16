// server.js
import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

const BOT_TOKEN = "YOUR_BOT_TOKEN";
const CHAT_ID = "YOUR_CHAT_ID";

app.post("/send", async (req, res) => {
    try {
        const { phone, note } = req.body;

        const text = `
📩 فرم جدید:
📱 شماره: ${phone}
📝 توضیحات: ${note}
        `;

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text
            })
        });

        res.json({ ok: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ ok: false, error: err.toString() });
    }
});

app.listen(3000, () => console.log("SERVER RUNNING ON PORT 3000"));
