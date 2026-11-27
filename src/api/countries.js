import api from "./config";

const transformCountry = (country) => {
  if (!country) return null;

  const currencies = Array.isArray(country.currencies)
    ? country.currencies.map((c) => ({
        code: c.code,
        name: c.name,
        symbol: c.symbol,
      }))
    : [];

  const languages = Array.isArray(country.languages)
    ? country.languages.map((l) => ({
        iso639_1: l.iso639_1,
        iso639_2: l.iso639_3 || l.iso639_2b || l.iso639_2t,
        name: l.name,
        nativeName: l.native_name || l.name,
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
    svg: country.flag?.url_svg || "",
    png: country.flag?.url_png || "",
  };

  const demonym = country.demonyms?.eng?.m || country.demonyms?.eng?.f || "N/A";

  const regionalBlocs = country.memberships
    ? Object.entries(country.memberships)
        .filter(([, value]) => value === true || value === 1)
        .map(([key]) => ({ acronym: key.toUpperCase() }))
    : [];

  return {
    name: country.names?.common || "Unknown",
    topLevelDomain: country.tlds || country.tld || [],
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
    numericCode: country.codes?.alpha_3 || country.codes?.alpha_2 || country.uuid || "",
    uuid: country.uuid || "",
    flags,
    currencies,
    languages,
    translations: country.names?.translations || {},
    flag: country.flag?.url_svg || "",
    regionalBlocs,
    cioc: country.codes?.cioc || "",
    independent: country.independent !== false,
  };
};

const FREE_PLAN_PAGE_SIZE = 100;

export const fetchAllCountries = async () => {
  const all = [];
  let offset = 0;
  let more = true;

  while (more) {
    const response = await api.get("", {
      params: {
        limit: FREE_PLAN_PAGE_SIZE,
        offset,
        response_fields_omit: "names.translations,leaders",
      },
    });

    const page = response.data?.data?.objects || [];
    all.push(...page.map(transformCountry));

    more = Boolean(response.data?.data?.meta?.more) && page.length > 0;
    offset += FREE_PLAN_PAGE_SIZE;
  }

  return all;
};

export const fetchCountryByCode = async (code) => {
  const value = String(code);
  const upper = value.toUpperCase();
  const property =
    upper.length === 2
      ? "codes.alpha_2"
      : upper.length === 3
        ? "codes.alpha_3"
        : "uuid";
  const path = property === "uuid" ? value : upper;
  const response = await api.get(`/${property}/${path}`, {
    params: {
      response_fields_omit: "names.translations,leaders",
    },
  });
  return transformCountry(response.data.data.objects?.[0]);
};

export const fetchCountriesByCodes = async (codes) => {
  if (!codes || codes.length === 0) return [];
  const results = await Promise.all(
    codes.map((code) => fetchCountryByCode(code).catch(() => null))
  );
  return results.filter(Boolean);
};