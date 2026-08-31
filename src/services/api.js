const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function fetchEmployees() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch employee data");
  }
  return response.json();
}