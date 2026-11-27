import fetch from "node-fetch";

const API_BASE_URL = process.env.REST_COUNTRIES_API_KEY;
const API_KEY = process.env.REST_COUNTRIES_API_KEY;

export default async function handler(req, res) {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);
  const apiPath = pathname.replace("/api/proxy", "") || "/";
  
  const searchParams = new URLSearchParams(req.query);
  searchParams.delete("pathname");
  const queryString = searchParams.toString() ? `?${searchParams.toString()}` : "";
  
  const targetUrl = `${API_BASE_URL}${apiPath}${queryString}`;
  
  try {
    const response = await fetch(targetUrl, {
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
    });
    
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error("Proxy error:", error);
    res.status(500).json({ error: "Failed to fetch from REST Countries API" });
  }
}