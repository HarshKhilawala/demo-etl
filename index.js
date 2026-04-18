const express = require("express");
const bodyParser = require("body-parser");
const client = require("./db.js");

const app = express();
const ports = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

client.connect().then(() => {
  console.log("Database Connected!");
  app.listen(ports, () => {
    console.log("Server up and running on port 3000!");
  });
});