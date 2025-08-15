const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post('/calculate', (req, res) => {
    const { expression } = req.body;
    try {
        // Cautious evaluation
        // Replace '√number' with 'Math.sqrt(number)'
        let safeExpression = expression.replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)');
        // Replace 'number√number' with 'number*Math.sqrt(number)'
        safeExpression = safeExpression.replace(/(\d+)\s*Math\.sqrt\((\d+(\.\d+)?)\)/g, '$1*Math.sqrt($2)');
        const result = eval(safeExpression);
        res.json({ result });
    } catch (error) {
        res.status(400).json({ result: 'Invalid Expression' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
