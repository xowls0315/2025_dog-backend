const express = require("express");
const cors = require("cors");

const dogController = require("./controller/dogController.js");
const validateDog = require("./middleware/validateDog.js");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// GET: /
app.get("/", (req, res) => {
  res.send("안녕하세요 Dog 서버 입니다.");
});

// CRUD Routes for Dogs
app.get("/dogs", dogController.getDogs);
app.post("/dogs", validateDog, dogController.addDog);
app.delete("/dogs/:id", dogController.deleteDog);
app.put("/dogs/:id", validateDog, dogController.updateDog);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
