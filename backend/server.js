const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(express.json()); // Yeh zaroori hai JSON data ke liye
app.use(cors());

mongoose
  .connect("mongodb://localhost:27017/inote")
  .then(() => console.log("Connected to mongoDB successfully"))
  .catch(err => console.log("An error accured", err));

app.use("/api/auth", require("./routes/auth"));
app.use('/api/notes',require('./routes/notes'))

app.listen(port, () => {
  console.log(`backend is running at port ${port}`);
});
