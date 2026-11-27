import React, { useState, useMemo } from "react";
import Layout from "../components/layout";
import { useCountries } from "../hooks";
import styles from "../styles/home.module.css";
import { IoMdSearch } from "react-icons/io";
import CircularIndeterminate from "../components/loader";
import {
  Grid,
  Card,
  Box,
  TextField,
  MenuItem,
  CardContent,
  CardMedia,
  Typography,
  InputAdornment,
  Alert,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  const { countries, loading, error, refetch } = useCountries();
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("All");

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch = country?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesRegion = region === "All" || country?.region === region;
      return matchesSearch && matchesRegion;
    });
  }, [countries, searchTerm, region]);

  const handleRetry = () => {
    refetch();
  };

  return (
    <Layout layoutClassName={styles.home}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: { xs: 4, sm: 4, md: 6 },
          flexWrap: "wrap",
          gap: 4,
        }}
      >
        <Box
          sx={(theme) => ({
            boxShadow: theme.boxShadow,
            backgroundColor: theme.palette.background.paper,
          })}
          className={styles.SearchInput_Wrapper}
        >
          <TextField
            search="true"
            variant="outlined"
            placeholder="Search for a country..."
            fullWidth
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <IoMdSearch className={styles.selectOption} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <TextField
          select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          variant="outlined"
          sx={(theme) => ({
            boxShadow: theme.boxShadow,
            backgroundColor: theme.palette.background.paper,
          })}
          className={styles.selectOption}
        >
          <MenuItem value="All">Filter by Region</MenuItem>
          <MenuItem value="Africa">Africa</MenuItem>
          <MenuItem value="Americas">Americas</MenuItem>
          <MenuItem value="Asia">Asia</MenuItem>
          <MenuItem value="Europe">Europe</MenuItem>
          <MenuItem value="Oceania">Oceania</MenuItem>
        </TextField>
      </Box>

      {error && (
        <Alert severity="warning" sx={{ mt: 6 }} action={
          <Button onClick={handleRetry} size="small" color="inherit">
            Retry
          </Button>
        }>
          {error}
        </Alert>
      )}

      {loading ? (
        <CircularIndeterminate />
      ) : (
        <Grid container spacing={8}>
          {filteredCountries.map((country, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={country.numericCode || country.alpha3Code || country.name || index}>
              <Card
                sx={(theme) => ({
                  boxShadow: theme.boxShadow,
                })}
                className={styles.country_cards}
              >
                <Link
                  to={`/country/${country.numericCode || country.alpha3Code}`}
                  className={styles.countries_link}
                >
                  {country.flags?.png || country.flag ? (
                    <CardMedia
                      sx={{ height: 160 }}
                      image={country.flags?.png || country.flag}
                      title={country.name}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: 160,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "grey.300",
                        fontWeight: "bold",
                        letterSpacing: 1,
                      }}
                    >
                      NO FLAG
                    </Box>
                  )}
                  <CardContent sx={{ padding: 2 }}>
                    <Typography
                      variant="h6"
                      sx={(theme) => ({
                        fontWeight: theme.typography.fontWeightBold,
                        mb: 1,
                      })}
                    >
                      {country.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mb: 0.5 }}
                      className={styles.country_detail}
                    >
                      <strong>Population: </strong>
                      <span>{country.population?.toLocaleString() || "N/A"}</span>
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mb: 0.5 }}
                      className={styles.country_detail}
                    >
                      <strong>Region: </strong>
                      <span>{country.region || "N/A"}</span>
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mb: 0.5 }}
                      className={styles.country_detail}
                    >
                      <strong>Capital: </strong>
                      <span>{country.capital || "N/A"}</span>
                    </Typography>
                  </CardContent>
                </Link>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Layout>
  );
};

export default Home;