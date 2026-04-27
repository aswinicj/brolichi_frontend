
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const submitContactForm = async (formData) => {
  const response = await fetch(`${BASE_URL}/api/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    const err = await response.json();
    throw err;
  }

  return response.json();
};
