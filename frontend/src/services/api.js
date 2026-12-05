const API_URL = import.meta.env.VITE_API_URL || "/api";

export async function request(path, options = {}) {
  const token = localStorage.getItem("career-token");
  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error("Could not connect to the server. Check that the backend is running.");
  }
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json().catch(() => ({}))
    : {};
  if (!response.ok) {
    if (response.status >= 500 && !contentType.includes("application/json")) {
      throw new Error(
        "The career backend is not responding. Start the backend and make sure MongoDB is configured."
      );
    }
    if (data.message === "An unexpected server error occurred.") {
      throw new Error(
        "The server could not complete this request. Check the backend logs and MongoDB connection."
      );
    }
    throw new Error(
      data.message ||
        `The career API returned HTTP ${response.status} for ${path}.`
    );
  }
  return data;
}
