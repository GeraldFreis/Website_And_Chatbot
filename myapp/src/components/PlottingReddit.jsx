import Plot from 'react-plotly.js';

function PostSentimentChart({ postId, sentimentHistory }) {
  
  if (!sentimentHistory[postId] || sentimentHistory[postId].length === 0) return null;

  const dataArr = sentimentHistory[postId];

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
          y: dataArr.map(p => p.modal),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'modal'
        }
      ]}
      layout={{
        title: `Sentiment Trend - ${postId}`,
        xaxis: { title: 'Time' },
        yaxis: { title: 'Sentiment', range: [0,3] },
        
        autosize: true,
      }}
      style={{ width:'40%', height:'400px' }}
    />
  )
}



export function SentimentChart({ history }) {
    if (!history || history.length === 0) { 
        return (
        <div style={{ width: '50%', height: '400px' }}>
            Loading chart...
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
        margin: { t: 60, r: 20, l: 50, b: 40 }
    }} />;
  }

export default PostSentimentChart;
