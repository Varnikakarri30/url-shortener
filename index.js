const express = require("express");
const app = express();
const urlRoutes = require("./routes/urlRoutes");

app.use(express.json());

// routes
app.use("/", urlRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});