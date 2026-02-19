const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/blogDB")
  .then(() => {
    console.log("Connected to Local MongoDB");
  })
  .catch((error) => {
    console.log("Database Connection Error:", error);
  });

const schema = mongoose.Schema({
  title: String,
  content: String,
  img_url: String,
});

const BlogModel = mongoose.model("blog", schema);

module.exports = BlogModel;
