import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Box,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
} from "@mui/material";
import CompanyList from "./components/CompanyList";
import companiesData from "./companies.json";

function App() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    setCompanies(companiesData);
  }, []);

  // Filter
  let filteredCompanies = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (industryFilter === "" || c.industry === industryFilter)
  );

  // Sort
  if (sortOrder === "asc") {
    filteredCompanies.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder === "desc") {
    filteredCompanies.sort((a, b) => b.name.localeCompare(a.name));
  }

  // Pagination
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCompanies = filteredCompanies.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const handleNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" align="center" gutterBottom color="primary">
        Companies Directory
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          label="Search by Name"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
        />

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Filter by Industry</InputLabel>
          <Select
            value={industryFilter}
            label="Filter by Industry"
            onChange={(e) => {
              setIndustryFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Technology">Technology</MenuItem>
            <MenuItem value="Finance">Finance</MenuItem>
            <MenuItem value="Healthcare">Healthcare</MenuItem>
            <MenuItem value="Retail">Retail</MenuItem>
            <MenuItem value="Automobile">Automobile</MenuItem>
            <MenuItem value="Entertainment">Entertainment</MenuItem>
            <MenuItem value="Electronics">Electronics</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Sort by Name</InputLabel>
          <Select
            value={sortOrder}
            label="Sort by Name"
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="asc">A - Z</MenuItem>
            <MenuItem value="desc">Z - A</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <CompanyList companies={paginatedCompanies} />

      <Box sx={{ display: "flex", justifyContent: "center", mt: 3, gap: 2 }}>
        <Button
          variant="contained"
          onClick={handlePrev}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <Typography
          variant="body1"
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          Page {currentPage} of {totalPages}
        </Typography>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </Box>
    </Container>
  );
}

export default App;
