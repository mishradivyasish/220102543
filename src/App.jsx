import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import StatisticsPage from "./pages/StatisticsPage";
import { getStoredUrls, recordClick } from "./utils/urlHelpers";

function RedirectHandler() {
  const { shortcode } = useParams();
  const urls = getStoredUrls();
  const match = urls.find((u) => u.shortcode === shortcode);

  if (match && match.expiresAt > Date.now()) {
    recordClick(shortcode, document.referrer || "direct");
    window.location.href = match.longUrl;
  } else {
    alert("Link expired or invalid.");
    return <Navigate to="/" />;
  }
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ShortenerPage />} />
        <Route path="/stats" element={<StatisticsPage />} />
        <Route path="/:shortcode" element={<RedirectHandler />} />
      </Routes>
    </Router>
  );
}
