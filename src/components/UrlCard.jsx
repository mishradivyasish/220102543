import { Card, CardContent, Typography } from "@mui/material";

export default function UrlCard({ url }) {
  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="body1">Long URL: {url.longUrl}</Typography>
        <Typography variant="body2">
          Short URL: <a href={url.shortUrl}>{url.shortUrl}</a>
        </Typography>
        <Typography variant="body2">Expires At: {new Date(url.expiresAt).toLocaleString()}</Typography>
      </CardContent>
    </Card>
  );
}
