export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { message } = req.body;

    // Simple mock AI response (replace with OpenAI if needed)
    const reply = "You said: " + message;

    res.status(200).json({ reply });
}
