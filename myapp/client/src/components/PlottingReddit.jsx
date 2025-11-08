import Plot from 'react-plotly.js';
import Logo from "../assets/GeraldLogo.png";
import { motion } from "framer-motion";

function PostSentimentChart({ postId, sentimentHistory }) {
  
  if (!sentimentHistory[postId] || sentimentHistory[postId].length === 0) return null;

  const dataArr = sentimentHistory[postId];
  console.log(dataArr)

  return (
    <Plot
      data={[
        {
          x: dataArr.map(p => new Date(p.timestamp)),
          y: dataArr.map(p => p.mean),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'mean'
        },
        {
          x: dataArr.map(p => new Date(p.timestamp)),
          y: dataArr.map(p => p.median),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'median'
        },
        {
          x: dataArr.map(p => new Date(p.timestamp)),
          y: dataArr.map(p => p.controversy),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'Controversy (positives vs negatives)'
        }
      ]}
      layout={{
        title: { text: "Comment Sentiment Over time", x: 0.5 },
        xaxis: {
            title: {
                text: "Time",   // <--- correct property
                font: { size: 12, family: 'Arial, sans-serif', color: 'black' }
            }
        },
        yaxis: {
        title: {
            text: "Sentiment Score",   // <--- correct property
            font: { size: 12, family: 'Arial, sans-serif', color: 'black' },
            
        },
        range: [0, 2.5],
        },
        margin: { t: 80, r: 20, l: 50, b: 40 }
    }}
      style={{ width:'40%', height:'400px' }}
    />
  )
}



export function SentimentChart({ history }) {
    if (!history || history.length === 0) { 
        return (
        <div style={{ width: '100%', height: '400px' }}>
            Loading chart...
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
        )
        ;
    }

    const latestValues = history[history.length - 1]?.sentiment_values || [];
    
    if (latestValues.length === 0) return null;

    const colors = ["blue", "orange", "red"];

    const data = [
      {
        x: latestValues,
        type: 'histogram',
        name: 'Sentiment Distribution',
        marker: {color: colors}, 
      }
    ];
  
    return <Plot data={data} style={{ width: '40%' }} 
    layout={{
        title: { text: "Sentiment Distribution", x: 0.5 },
        xaxis: {
            title: {
                text: "Sentiment of Comments",   // <--- correct property
                font: { size: 12, family: 'Arial, sans-serif', color: 'black' }
            }
        },
        yaxis: {
        title: {
            text: "Number of Comments",   // <--- correct property
            font: { size: 12, family: 'Arial, sans-serif', color: 'black' },
        },
        },
        margin: { t: 80, r: 20, l: 50, b: 40 }
    }} />;
  }

export default PostSentimentChart;
