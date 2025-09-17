const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("./db");
const dotenv = require("dotenv");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
