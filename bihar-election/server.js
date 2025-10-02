const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

const votesFile = path.join(__dirname, "data", "votes.json");
const commentsFile = path.join(__dirname, "data", "comments.json");

const parties = ["BJP", "Congress", "Janswaraj", "RJD", "Other", "NOTA"];

function readJSON(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file));
  } catch {
    return fallback;
  }
}

app.post("/vote", (req, res) => {
  const { party, comment } = req.body;
  if (!parties.includes(party)) return res.status(400).json({ error: "Invalid party." });

  const votes = readJSON(votesFile, {});
  votes[party] = (votes[party] || 0) + 1;
  fs.writeFileSync(votesFile, JSON.stringify(votes));

  const comments = readJSON(commentsFile, []);
  if (comment && comment.trim()) comments.push(comment.trim());
  fs.writeFileSync(commentsFile, JSON.stringify(comments));

  const total = Object.values(votes).reduce((a, b) => a + b, 0);
  res.json({ votes, total, comments });
});

app.listen(PORT, () => console.log("Server running on port", PORT));
