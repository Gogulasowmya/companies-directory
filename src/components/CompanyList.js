import React from "react";
import { Card, CardContent, Typography, Grid, Chip, Box } from "@mui/material";

const CompanyList = ({ companies }) => {
  if (!companies.length) {
    return (
      <Typography variant="h6" align="center" color="text.secondary">
        No companies found.
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={3}>
        {companies.map((company) => (
          <Grid item xs={12} sm={6} md={4} key={company.id}>
            <Card sx={{ borderRadius: 3, boxShadow: 3, height: "100%" }}>
              <CardContent>
                <Typography variant="h6" gutterBottom color="primary">
                  {company.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  📍 Location: {company.location}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  🏭 Industry: {company.industry}
                </Typography>
                {company.employees && (
                  <Typography variant="body2" color="text.secondary">
                    👥 Employees: {company.employees}
                  </Typography>
                )}
                <Box mt={1}>
                  <Chip
                    label={company.industry}
                    color="primary"
                    variant="outlined"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CompanyList;




