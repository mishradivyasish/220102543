import { useState } from "react";
import { Container, Typography } from "@mui/material";
import ShortenForm from "../components/ShortenForm";
import UrlCard from "../components/UrlCard";
import { generateShortUrl, getStoredUrls } from "../utils/urlHelpers";
import logger from "../utils/logger";

export default function ShortenerPage() {
  const [urls, setUrls] = useState(getStoredUrls());

  const handleShorten = (longUrl, validity, customCode) => {
    const newUrl = generateShortUrl(longUrl, validity, customCode);
    logger.info("New URL shortened", newUrl);
    setUrls([...urls, newUrl]);
  };

  return (
    <div className="flex justify-center">
    <div className="mt-20 w-5xl">
      <h1 className="text-4xl text-gray-500 ml-100" gutterBottom>
        URL Shortener
      </h1>
      <ShortenForm onShorten={handleShorten} />
      {urls.map((url, i) => (
        <UrlCard key={i} url={url} />
      ))}
    </div>
    </div>
  );
} 