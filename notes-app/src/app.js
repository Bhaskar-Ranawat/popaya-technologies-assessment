const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const noteRoutes = require("./routes/notes.routes");
app.use("/api/notes", noteRoutes);

app.get("/", (req, res) => {
  res.send("Hello world!");
});

const errorHandler = require("./middleware/error.middleware");
app.use(errorHandler);

module.exports = app;
