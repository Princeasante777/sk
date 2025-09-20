// Smooth scroll for nav links and active state
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    anchor.classList.add('active');
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Gallery search suggestions
const searchInput = document.getElementById('searchInput');
const suggestionsBox = document.getElementById('search-suggestions');
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const galleryTitles = galleryItems.map(item => ({
  id: item.id,
  title: item.getAttribute('data-title'),
}));

searchInput.addEventListener('input', function () {
  const query = searchInput.value.trim().toLowerCase();
  suggestionsBox.innerHTML = '';
  if (!query) {
    suggestionsBox.style.display = 'none';
    galleryItems.forEach(item => item.style.display = '');
    return;
  }
  let matches = galleryTitles.filter(g => g.title.toLowerCase().includes(query));
  if (matches.length === 0) {
    suggestionsBox.style.display = 'none';
    galleryItems.forEach(item => item.style.display = 'none');
    return;
  }
  suggestionsBox.style.display = 'block';
  matches.forEach(g => {
    let div = document.createElement('div');
    div.className = 'suggestion';
    div.textContent = g.title;
    div.onclick = function () {
      let el = document.getElementById(g.id);
      if (el) {
        el.scrollIntoView({behavior: "smooth", block: "center"});
        el.classList.add('highlight');
        setTimeout(() => el.classList.remove('highlight'), 1200);
      }
      suggestionsBox.style.display = 'none';
      searchInput.value = g.title;
    };
    suggestionsBox.appendChild(div);
  });
  galleryItems.forEach(item => {
    if (matches.some(g => g.id === item.id)) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
});
searchInput.addEventListener('blur', () => {
  setTimeout(() => { suggestionsBox.style.display = 'none'; }, 180);
});
// Gallery fade-in animation
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 170 + i * 140);
  });
});