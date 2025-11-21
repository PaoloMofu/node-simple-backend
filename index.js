const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <h1>Jan Paolo Medalla Violanda</h1>
    <h2>BSIT-BA 4102</h2>
    <p><i>""Strive for progress, not perfection."</i></p>
  `);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
