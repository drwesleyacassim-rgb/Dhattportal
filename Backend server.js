const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

app.post('/generate-id', (req, res) => {
    const uniqueId = uuidv4();
    res.json({ uniqueId });
});

app.post('/generate-signature', (req, res) => {
    const digitalSignature = `SIG-${uuidv4()}`;
    res.json({ digitalSignature });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
