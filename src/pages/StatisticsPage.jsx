import { Container, Typography } from "@mui/material";
import StatsTable from "../components/StatsTable";

export default function StatisticsPage() {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      <StatsTable />
    </Container>
  );
}
