import { useEffect, useState, useRef, useLayoutEffect } from "react";
import Section from "./Section";
import PostSentimentChart from "./PlottingReddit";
import {SentimentChart} from "./PlottingReddit";
import RedditDropDown from "./RedditDropDown";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import Logo from "../assets/GeraldLogo.png";



const API_BASE = process.env.REACT_APP_BACKEND_URL || "http://localhost:4000";

function RedditTrends() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [textData, setTextData] = useState({}); // store comments per post ID
  const [sentimentHistory, setSentimentHistory] = useState({});
  const [open, setOpen] = useState(false);
  const [subreddit, setSubreddit] = useState("technology")
  const sectionRef = useRef();
  const [sectionHeight, setSectionHeight] = useState("auto");

  const updateHeight = () => {
    if (sectionRef.current) {
      // const rect = sectionRef.current.getBoundingClientRect();
      const contentHeight = sectionRef.current.scrollHeight;
      setSectionHeight(contentHeight + 32); // add some extra space
    }
  };

  // Fetch top posts
  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/api/reddit/trending?subreddit=${subreddit}&limit=5&t=day`)
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [subreddit]);

  useEffect(() => {
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useLayoutEffect(() => {
    updateHeight();
  }, [posts]);

  // After posts load, fetch comments for each post
  useEffect(() => {
    if (posts.length === 0) return;
  
    const fetchAndPredictAll = async () => {
      try {
        const updates = await Promise.all(posts.map(async (post) => {
          const encodedUrl = encodeURIComponent(post.url);
          const commentsRes = await fetch(`${API_BASE}/api/reddit/trending/specifics?url=${encodedUrl}`);
          const comments = await commentsRes.json();
          const cleanedComments = comments.map(c => c.replace(/[^a-zA-Z0-9\s.,!?]/g, ''));
  
          const predictRes = await fetch(`${API_BASE}/api/predict`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ passed_comments: cleanedComments })
          });
          const result = await predictRes.json();
  
          return {
            postId: post.id,
            entry: {
              timestamp: Date.now(),
              mean: result.avg_label,
              median: result.median_label,
              modal: result.modal_label,
              sentiment_values: result.sentiment_values || []
            }
          };
        }));
  
        // Build the full new state
        setSentimentHistory(prev => {
          const newState = { ...prev };
          updates.forEach(u => {
            const existing = newState[u.postId] || [];
            newState[u.postId] = [...existing, u.entry];
          });
          return newState;
        });
  
      } catch (err) {
        console.error(err);
      }
    };
  
    fetchAndPredictAll();
    const intervalId = setInterval(fetchAndPredictAll, 240000);
    return () => clearInterval(intervalId);
  
  }, [posts]);

  if (loading){
     return ( 
      <div className="justify-center items-center text-center">
          <h1 className="font-bold text-6xl text-center">
            Loading Reddit posts...
          </h1>
          <motion.img
          src={Logo}
          className="w-40 h-40"
          animate={{ opacity: [1, 0, 1] }}
          transition={{
            duration: 3,       // total time for full cycle
            repeat: Infinity,  // loop forever
            repeatType: "loop" // or "reverse" if you want ping-pong subtle
          }}
          />
      </div>
      
     );
  }

  return (
    <Section
            ref={sectionRef}
            bg="bg-gradient-to-b from-accent to-primary dark:from-gray-800 dark:to-gray-900"
            style={{ minHeight: sectionHeight }}
            className="pt-20"
          >
            <Navbar />      
      <div className="items-center justify-items text-center pt-20">
        <h1 className="text-6xl sm:text-5xl font-bold text-white text-center"> Top Reddit Posts Today at r/{subreddit}</h1>
        <RedditDropDown open={open} setOpen={setOpen} setSubreddit={setSubreddit}/>
      </div>

      <ul>
        {posts.map((post) => (
            <li key={post.id} className="mb-3">
              <div className={` relative p-6 rounded-xl shadow-lg backdrop-blur-md cursor-pointer overflow-hidden flex flex-col`}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 text-sm sm:text-base"
                >
                  {post.title}
                </a>
                <div className="text-gray-600 text-sm">
                  👍 {post.score} • 💬 {post.num_comments} • by {post.author}
                </div>
                {textData[post.id] && (
                  <p className="text-xs text-gray-500 mt-2">
                    ({textData[post.id].slice(0, 120)}…)
                  </p>
                )}
                <div className="flex justify-items center-items text-center">
                  <PostSentimentChart postId={post.id} sentimentHistory={sentimentHistory}/>
                  
                  <SentimentChart history={sentimentHistory[post.id]} />
                </div>
              
              </div>

            </li>
        ))}
      </ul>
    </Section>
  );
}

export default RedditTrends;