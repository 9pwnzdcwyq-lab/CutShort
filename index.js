document.addEventListener('DOMContentLoaded', () => {
  const autoToggle = document.getElementById('autoBrightnessToggle');
  const manualToggle = document.getElementById('manualBrightnessToggle'); // If you have manual toggle checkbox
  const body = document.body;

  // Manual toggle behavior
  if (manualToggle) {
    manualToggle.addEventListener('change', () => {
      if (!autoToggle.checked) {
        if (manualToggle.checked) {
          body.classList.add('light-mode');
        } else {
          body.classList.remove('light-mode');
        }
      }
    });
  }

  // Auto brightness behavior
  autoToggle.addEventListener('change', () => {
    if (autoToggle.checked) {
      applyAutoBrightness();
      if (manualToggle) {
        manualToggle.disabled = true;
        manualToggle.checked = false; // uncheck manual toggle when auto enabled
        manualToggle.style.opacity = 0.5;
      }
    } else {
      if (manualToggle) {
        manualToggle.disabled = false;
        manualToggle.style.opacity = 1;
      }
    }
  });

  function applyAutoBrightness() {
    const hour = new Date().getHours();
    const isDayTime = hour >= 7 && hour < 19;

    if (isDayTime) {
      body.classList.add('light-mode');
    } else {
      body.classList.remove('light-mode');
    }
  }

// Search bar functionality
const searchBar = document.getElementById('searchBar');
const items = document.querySelectorAll('ol li');
const noResultsMessage = document.getElementById('noResultsMessage');

searchBar.addEventListener('input', () => {
  const query = searchBar.value.toLowerCase().trim();
  let anyVisible = false;

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    const match = text.includes(query);
    item.style.display = match ? '' : 'none';
    if (match) anyVisible = true;
  });

  // Show or hide "No results" message
// Show or hide "No results" message
if (!anyVisible && query !== '') {
  noResultsMessage.textContent = `No results for "${searchBar.value}"`;
  noResultsMessage.style.display = 'block';
} else {
  noResultsMessage.style.display = 'none';
}

});
});