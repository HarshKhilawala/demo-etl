const express = require("express");
const bodyParser = require("body-parser");
const client = require("./db.js");

const app = express();
const ports = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

