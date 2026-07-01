const result = document.getElementById('result');
const button = document.getElementById('fetchButton');

button.addEventListener('click', async () => {
  result.textContent = 'Loading brand story...';

  try {
    const response = await fetch('http://localhost:5000/api/brand');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    result.innerHTML = `
      <strong>${data.name}</strong><br />
      ${data.tagline}<br />
      <em>${data.mission}</em>
    `;
  } catch (error) {
    console.error(error);
    result.textContent = 'Unable to load brand story. Please try again later.';
  }
});
