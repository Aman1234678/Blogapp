const express = require("express");
const cors = require("cors");
const BlogModel = require("./connection");

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());

app.post("/add", async (req, res) => {
  try {
    const data = new BlogModel(req.body);
    await data.save();
    res.status(201).json({ message: "Data has been posted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add data" });
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Data has been deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete data" });
  }
});

app.put("/update/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: "Data has been updated" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update data" });
  }
});

app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
