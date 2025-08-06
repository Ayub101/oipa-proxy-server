// index.js
const express = require('express');
const fetch = require('node-fetch');
const app = express();
require('dotenv').config();

const USERNAME = process.env.USERNAME;
const PASSWORD = process.env.PASSWORD;

app.get('/api/client', async (req, res) => {
  const clientId = req.query.clientId;
  const url = `http://ofss-mum-5750.snbomprshared1.gbucdsint02bom.oraclevcn.com:7006/PASService/rest/services/clients/${clientId}`;

  const headers = {
    Authorization: 'Basic ' + Buffer.from(`${USERNAME}:${PASSWORD}`).toString('base64'),
  };

  try {
    const response = await fetch(url, { headers });
    const text = await response.text(); // Fallback for large/invalid JSON
    try {
      const json = JSON.parse(text);
      res.json(json);
    } catch (e) {
      res.type('text').send(text); // Send raw if not JSON
    }
  } catch (error) {
    res.status(500).send('Error: ' + error.message);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Proxy running on port ${PORT}`);
});
