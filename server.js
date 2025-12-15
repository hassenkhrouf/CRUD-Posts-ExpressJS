import express from "express";
import path from "path";
import postsRouter from "./routes/posts.js";

const app = express();
const port = 4000;
const __dirname = path.resolve();

// middleware to parse JSON and urlencoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// midlware to serve static files
app.use(express.static(path.join(__dirname, "public")));

// route to serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
// use posts router
app.use("/api/posts", postsRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
