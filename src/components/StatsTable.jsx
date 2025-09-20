import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { getStoredUrls } from "../utils/urlHelpers";

export default function StatsTable() {
  const urls = getStoredUrls();

  return (
    <TableContainer component={Paper} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Clicks</TableCell>
            <TableCell>Expiry</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((url, i) => (
            <TableRow key={i}>
              <TableCell>{url.shortUrl}</TableCell>
              <TableCell>{url.clicks.length}</TableCell>
              <TableCell>{new Date(url.expiresAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
