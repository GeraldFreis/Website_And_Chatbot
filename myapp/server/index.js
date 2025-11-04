import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import {spawn} from "child_process";
let accessToken = null;
let tokenExpires = 0;
import dotenv from "dotenv";
dotenv.config();

async function getRedditToken() {
  if (Date.now() < tokenExpires) return accessToken;

  const auth = Buffer.from(`${process.env.REDDIT_CLIENT_ID}:${process.env.REDDIT_CLIENT_SECRET}`).toString("base64");

  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });

  const data = await res.json();
  accessToken = data.access_token;
  tokenExpires = Date.now() + (data.expires_in * 1000) - 10000; // refresh slight early

  return accessToken;
}

async function redditFetch(url) {
    const token = await getRedditToken();
    const res = await fetch(url, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "User-Agent": "RedditTrendsApp/1.0"
      }
    });
  
    return res.json();
  }

const app = express();
app.use(cors());
app.use(express.json());

// Fetch trending posts
app.get("/api/reddit/trending", async (req, res) => {
  const { subreddit = "technology", sort = "top", limit = 5, t = "day" } = req.query;
  const url = `https://oauth.reddit.com/r/${subreddit}/${sort}.json?limit=${limit}&t=${t}`;
  try {
    const json = await redditFetch(url);
    const posts = json.data.children.map((child) => ({
      id: child.data.id,
      title: child.data.title,
      url: `https://reddit.com${child.data.permalink}`,
      score: child.data.score,
      author: child.data.author,
      subreddit: child.data.subreddit,
      num_comments: child.data.num_comments,
    }));
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch Reddit posts" });
  }
});

// Fetch comments for a given post
app.get("/api/reddit/trending/specifics", async (req, res) => {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: "Missing url parameter" });
  
    const decodedUrl = decodeURIComponent(url);
    const normalizedUrl = decodedUrl
        .replace("https://reddit.com", "https://oauth.reddit.com")
        .replace(/\/$/, ""); // remove trailing slash

    // Reddit JSON endpoint
    const apiUrl = `${normalizedUrl}.json?limit=2000`;

    console.log("Fetching comments from:", apiUrl); // <-- debug line

    try {
      const json = await redditFetch(apiUrl);
  
      // Reddit’s .json endpoint gives an array: [post info, comments]
      const comments = json[1]?.data?.children
        ?.filter(child => child.kind === "t1") // only comments
        ?.map(child => child.data.body)
        ?.filter(Boolean) || [];
  
      res.json(comments);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to fetch Reddit comments" });
    }
  });

  // passing comments to the predict api to get their sentiment analysis
app.post("/api/predict", async(req, res) => {
    const { passed_comments } = req.body;

    // catching basic error
    if (!passed_comments || !Array.isArray(passed_comments) || passed_comments.length === 0) {
        return res.status(400).json({ error: "Missing or invalid comments array" });
      }

    const pyProcess = spawn("python3.8", ["./predict.py", JSON.stringify(passed_comments)]) // running python predict script
    let result = "";

    // printing the stdout to a string and returning that
    pyProcess.stdout.on("data", (data) => {
        result += data.toString();
    });
    pyProcess.stderr.on("data", (data) => {
        console.error("Python error:", data.toString());
    });

    pyProcess.on("close", (code) => {
        try {
        const output = JSON.parse(result.trim());
        res.json(output);
        } catch (err) {
            console.error("Python output:", result);
            res.status(500).json({ error: "Failed to parse Python output" });
        }
    });

});

app.listen(4000, () => console.log("Server running on port 4000"));