const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

const dbConnection = require("./helper/mongoose");

dbConnection()
  .then(() => {
    console.log("Connected to MongoDB");

    const authrouter = require("./routers/Auther");
    const catrouter = require("./routers/category");
    const commentrouter = require("./routers/comments");
    const postrouter = require("./routers/post");
    const userrouter = require("./routers/users");

    app.use("/author", authrouter);
    app.use("/category", catrouter);
    app.use("/comment", commentrouter);
    app.use("/post", postrouter);
    app.use("/users", userrouter);

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });