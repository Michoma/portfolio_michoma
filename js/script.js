// Dark Mode Toggle
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent =
      document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
  });
}

// Show More Button (on About Page)
const showMoreBtn = document.getElementById('showMoreBtn');
if (showMoreBtn) {
  const extraInfo = document.getElementById('extraInfo');
  showMoreBtn.addEventListener('click', () => {
    extraInfo.classList.toggle('d-none');
    showMoreBtn.textContent = extraInfo.classList.contains('d-none')
      ? 'Show More'
      : 'Show Less';
  });
}
