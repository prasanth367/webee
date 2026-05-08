const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '/')));

// This fixes the "Connection Error"
app.post('/api/checkout', (req, res) => {
    console.log("Order received:", req.body);
    res.status(200).json({ status: "Success" });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server live on port ${PORT}`));