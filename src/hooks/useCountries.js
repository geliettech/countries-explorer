import { useState, useEffect, useCallback } from "react";
import { fetchAllCountries } from "../api";
import { countriesData as mockCountriesData } from "../data";

export const useCountries = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCountries = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchAllCountries();
      if (!data || data.length === 0) {
        throw new Error("Empty data received from API");
      }
      setCountries(data);
    } catch (err) {
      console.warn("API failed, falling back to mock data:", err.message);
      setCountries(mockCountriesData);
      setError("Using offline data. Some information may be outdated.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  return { countries, loading, error, refetch: loadCountries };
};