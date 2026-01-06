const BASE_URL = "http://localhost:5000";

export async function sendUserQuery(text) {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text }),
  });
  return res.json();
}
