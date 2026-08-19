const API_BASE_URL = process.env.API_BASE_URL;
const API_TOKEN = process.env.NEXT_PUBLIC_REST_API_KEY;

if (!API_TOKEN) {
  console.warn("Warning: KEY is not set");
}

export const apiConfig = {
  baseUrl: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    ...(API_TOKEN && { Authorization: `Bearer ${API_TOKEN}` }),
  },
};
