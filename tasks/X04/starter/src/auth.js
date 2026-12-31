export async function loadProfile(apiKey) {
  const response = await fetch('/api/profile', {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  return response.json();
}

export async function saveProfile(formData) {
  const response = await fetch('/api/profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  return response.json();
}
