import React from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/layout";
import { CardMedia, Box, Button, Typography, Grid, Alert } from "@mui/material";
import { FaArrowLeftLong } from "react-icons/fa6";
import CircularIndeterminate from "../components/loader";
import styles from "../styles/countryDetails.module.css";
import { useCountryDetails } from "../hooks";

const CountryDetails = () => {
  const { numericCode } = useParams();
  const { country, borderCountries, loading, error, refetch } = useCountryDetails(numericCode);

  const handleRetry = () => {
    refetch();
  };

  const formatList = (items) =>
    Array.isArray(items) && items.length > 0 ? items.join(", ") : "N/A";

  return (
    <Layout layoutClassName={styles.countryDetails}>
      <Button
        component={Link}
        to="/"
        sx={(theme) => ({
          color: theme.palette.text.primary,
          backgroundColor: theme.palette.background.paper,
          boxShadow: theme.boxShadow,
          mb: 8,
          mt: 3,
          padding: "8px 28px",
          borderRadius: "6px",
          "&:hover": {
            textDecoration: "underline",
          },
        })}
      >
        <FaArrowLeftLong />
        <Typography
          component="span"
          sx={{
            marginLeft: "6px",
            textTransform: "capitalize",
            fontSize: { xs: "12px", sm: "14px" },
          }}
        >
          back
        </Typography>
      </Button>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} action={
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
        country && (
          <Grid
            container
            spacing={4}
            alignItems="center"
            columnSpacing={{ xs: 1, sm: 2, md: 10 }}
          >
            <Grid
              item
              xs={12}
              md={6}
              sx={{ height: { xs: 200, sm: 300, md: 400 } }}
            >
              {country.flags?.svg || country.flag ? (
                <CardMedia
                  component="img"
                  image={country.flags?.svg || country.flag}
                  alt={`${country.name} flag`}
                  sx={{ height: "100%", objectFit: "cover" }}
                />
              ) : (
                <Box
                  sx={{
                    height: "100%",
                    minHeight: { xs: 200, sm: 300, md: 400 },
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
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography
                variant="h5"
                sx={(theme) => ({
                  fontWeight: theme.typography.fontWeightBold,
                  lineHeight: 3,
                })}
                gutterBottom
              >
                {country.name}
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography className={styles.country_details}>
                    <strong>Native Name: </strong>
                    <span>{country.nativeName || "N/A"}</span>
                  </Typography>
                  <Typography className={styles.country_details}>
                    <strong>Population: </strong>
                    <span>
                      {country.population
                        ? country.population.toLocaleString()
                        : "N/A"}
                    </span>
                  </Typography>
                  <Typography className={styles.country_details}>
                    <strong>Region: </strong>
                    <span>{country.region || "N/A"}</span>
                  </Typography>
                  <Typography className={styles.country_details}>
                    <strong>Sub Region: </strong>
                    <span>{country.subregion || "N/A"}</span>
                  </Typography>
                  <Typography className={styles.country_details}>
                    <strong>Capital: </strong>
                    <span>{country.capital || "N/A"}</span>
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography className={styles.country_details}>
                    <strong>Top Level Domain: </strong>
                    <span>{formatList(country.topLevelDomain)}</span>
                  </Typography>
                  <Typography className={styles.country_details}>
                    <strong>Currencies: </strong>
                    <span>
                      {formatList(
                        country.currencies?.map((currency) => currency.name)
                      )}
                    </span>
                  </Typography>
                  <Typography className={styles.country_details}>
                    <strong>Languages: </strong>
                    <span>
                      {formatList(
                        country.languages?.map((language) => language.name)
                      )}
                    </span>
                  </Typography>
                </Grid>
              </Grid>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: { xs: "wrap", sm: "wrap", md: "nowrap" },
                  alignItems: "center",
                  gap: 1,
                  mt: 4,
                }}
              >
                <Typography
                  variant="h6"
                  sx={(theme) => ({
                    fontWeight: theme.typography.fontWeightMedium,
                    fontSize: theme.typography.fontSizeMedium,
                  })}
                >
                  Border Countries:
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: { xs: "wrap", sm: "wrap", md: "wrap" },
                    gap: 2,
                  }}
                >
                  {borderCountries.length > 0 ? (
                    borderCountries.map((borderCountry) => (
                      <Button
                        component={Link}
                        to={`/country/${borderCountry.numericCode || borderCountry.alpha3Code || borderCountry.uuid}`}
                        key={borderCountry.numericCode || borderCountry.alpha3Code || borderCountry.uuid || borderCountry.name}
                        sx={(theme) => ({
                          color: theme.palette.text.primary,
                          backgroundColor: theme.palette.background.paper,
                          boxShadow: theme.boxShadow,
                          fontWeight: theme.typography.fontWeightLight,
                          textTransform: "none",
                          borderRadius: "2px",
                          padding: "2px 10px",
                        })}
                      >
                        {borderCountry.name}
                      </Button>
                    ))
                  ) : (
                    <Button disabled>None</Button>
                  )}
                </Box>
              </Box>
            </Grid>
          </Grid>
        )
      )}
    </Layout>
  );
};

export default CountryDetails;