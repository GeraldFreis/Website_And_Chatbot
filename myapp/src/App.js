import './index.css';
import Home from "./components/Home"
import { Routes, Route } from "react-router-dom";
import MLmodel from './components/MLmodel';
import RedditTrends from './components/RedditVision';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/MLmodel" element={<MLmodel />} />
      <Route path="/RedditVision" element={<RedditTrends />} />
    </Routes>
  );
}

export default App;