import { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

export default function ShortenForm({ onShorten }) {
  const [longUrl, setLongUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [customCode, setCustomCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!longUrl.startsWith("http")) {
      alert("Invalid URL. Must start with http/https.");
      return;
    }
    onShorten(longUrl, validity ? parseInt(validity) : 30, customCode);
    setLongUrl("");
    setValidity("");
    setCustomCode("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField label="Original URL" value={longUrl} onChange={(e) => setLongUrl(e.target.value)} required />
        <TextField label="Validity (minutes)" value={validity} onChange={(e) => setValidity(e.target.value)} type="number" />
        <TextField label="Custom Shortcode" value={customCode} onChange={(e) => setCustomCode(e.target.value)} />
        <Button type="submit" variant="contained">Shorten</Button>
      </Stack>
    </form>
  );
}
