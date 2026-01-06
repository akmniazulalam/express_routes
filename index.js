const express = require("express");
const app = express();
const port = 3000;
const level1 = require("./routes/level1");

app.use("/level1", level1);

app.get("/", (req, res) => {
  res.send(`<h2>Home Page</h2>
        <a href="${req.baseUrl}/level1" style="font-size: 20px;">Level 1</a>`);
});
app.listen(port, () => {
  console.log("Server is running");
});
