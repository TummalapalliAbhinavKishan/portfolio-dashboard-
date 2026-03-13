

const express = require("express");
const cors = require("cors");
const stockRoutes = require("./routes/stockRoutes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


app.use("/api/stocks", stockRoutes);


app.get("/", (req, res) => {
  res.json({ message: "Portfolio Dashboard Backend is running!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
