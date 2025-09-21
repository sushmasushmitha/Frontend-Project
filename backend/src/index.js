// Minimal server skeleton (fill with full code from README/canvas)
const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => res.send('YouTube Mini-Dashboard Backend'));
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server running on', PORT));
