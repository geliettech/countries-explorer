import { useState, useEffect, useCallback } from "react";
import { fetchCountryByCode, fetchCountriesByCodes } from "../api";
import { countriesData as mockCountriesData } from "../data";

export const useCountryDetails = (numericCode) => {
  const [country, setCountry] = useState(null);
  const [borderCountries, setBorderCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const findMockCountry = useCallback((code) => {
    return mockCountriesData.find((c) => c.numericCode === code || c.alpha3Code === code);
  }, []);

  const findMockBorderCountries = useCallback((borders) => {
    if (!borders || borders.length === 0) return [];
    return borders
      .map((borderCode) => mockCountriesData.find((c) => c.alpha3Code === borderCode))
      .filter((c) => c);
  }, []);

  const loadCountryDetails = useCallback(async () => {
    if (!numericCode) return;

    setLoading(true);
    setError(null);

    try {
      const countryData = await fetchCountryByCode(numericCode);
      
      if (!countryData) {
        throw new Error("Country not found");
      }

      setCountry(countryData);

      if (countryData.borders && countryData.borders.length > 0) {
        try {
          const borderData = await fetchCountriesByCodes(countryData.borders);
          setBorderCountries(borderData);
        } catch (borderErr) {
          console.warn("Failed to fetch border countries from API, using mock:", borderErr.message);
          const mockBorderData = findMockBorderCountries(countryData.borders);
          setBorderCountries(mockBorderData);
        }
      }
    } catch (err) {
      console.warn("API failed, falling back to mock data:", err.message);
      
      const mockCountry = findMockCountry(numericCode);
      if (mockCountry) {
        setCountry(mockCountry);
        if (mockCountry.borders && mockCountry.borders.length > 0) {
          const mockBorderData = findMockBorderCountries(mockCountry.borders);
          setBorderCountries(mockBorderData);
        }
        setError("Using offline data. Some information may be outdated.");
      } else {
        setError(`Failed to load country details: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  }, [numericCode, findMockCountry, findMockBorderCountries]);

  useEffect(() => {
    loadCountryDetails();
  }, [loadCountryDetails]);

  return { country, borderCountries, loading, error, refetch: loadCountryDetails };
};