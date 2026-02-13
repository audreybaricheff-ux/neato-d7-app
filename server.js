const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const BASE_URL = "https://beehive.neatocloud.com";

app.get("/robots", async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/users/me/robots`, {
      headers: {
        Authorization: `Bearer ${process.env.NEATO_TOKEN}`
      }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/command/:serial", async (req, res) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/robots/${req.params.serial}/messages`,
      req.body,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEATO_TOKEN}`
        }
      }
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/state/:serial", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/robots/${req.params.serial}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEATO_TOKEN}`
        }
      }
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running");
});
