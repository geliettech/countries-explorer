import api from "./config";

const transformCountry = (country) => {
  if (!country) return null;

  const currencies = country.currencies
    ? Object.entries(country.currencies).map(([code, c]) => ({
        code,
        name: c.name,
        symbol: c.symbol,
      }))
    : [];

  const languages = country.languages
    ? Object.entries(country.languages).map(([code, name]) => ({
        iso639_1: code.slice(0, 2),
        iso639_2: code,
        name,
        nativeName: name,
      }))
    : [];

  const callingCodes = country.calling_codes
    ? country.calling_codes.map((c) => `+${c}`)
    : [];

  const capital = country.capitals?.[0]?.name || "N/A";

  const nativeName = country.names?.native
    ? Object.values(country.names.native)[0]?.common || country.names.common
    : country.names?.common;

  const flags = {
    svg: country.flag?.svg || "",
    png: country.flag?.png || "",
  };

  const demonym = country.demonyms?.eng?.m || country.demonyms?.eng?.f || "N/A";

  const regionalBlocs = country.memberships
    ? Object.entries(country.memberships)
        .filter(([, value]) => value === true || value === 1)
        .map(([key]) => ({ acronym: key.toUpperCase() }))
    : [];

  return {
    name: country.names?.common || "Unknown",
    topLevelDomain: country.tld || [],
    alpha2Code: country.codes?.alpha_2 || "",
    alpha3Code: country.codes?.alpha_3 || "",
    callingCodes,
    capital,
    altSpellings: country.names?.alternates || [],
    subregion: country.subregion || "N/A",
    region: country.region || "N/A",
    population: country.population || 0,
    latlng: country.latlng || [],
    demonym,
    area: country.area || 0,
    timezones: country.timezones || [],
    borders: country.borders || [],
    nativeName,
    numericCode: country.codes?.alpha_3 || country.codes?.alpha_2 || "",
    flags,
    currencies,
    languages,
    translations: country.names?.translations || {},
    flag: country.flag?.svg || "",
    regionalBlocs,
    cioc: country.codes?.cioc || "",
    independent: country.independent !== false,
  };
};

const extractCountries = (response) => {
  if (!response.data?.data?.objects) return [];
  return response.data.data.objects.map(transformCountry);
};

export const fetchAllCountries = async () => {
  const response = await api.get("/", {
    params: {
      limit: 250,
      response_fields_omit: "names.translations,leaders",
    },
  });
  return extractCountries(response);
};

export const fetchCountryByCode = async (code) => {
  const response = await api.get(`/codes.alpha_2/${code.toUpperCase()}`, {
    params: {
      response_fields_omit: "names.translations,leaders",
    },
  });
  return transformCountry(response.data.data.objects?.[0]);
};

export const fetchCountriesByCodes = async (codes) => {
  if (!codes || codes.length === 0) return [];
  const response = await api.get("/code", {
    params: {
      q: codes.join(","),
      response_fields_omit: "names.translations,leaders",
    },
  });
  return extractCountries(response);
};