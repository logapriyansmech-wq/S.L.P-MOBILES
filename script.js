// S.L.P MOBILES - front-end interactions. No database required.
document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());
const toggle = document.querySelector('.menu-toggle');
if (toggle) toggle.addEventListener('click', () => document.querySelector('.site-header nav').classList.toggle('open'));

const search = document.getElementById('searchInput');
const filter = document.getElementById('brandFilter');
function filterProducts() {
  const term = (search?.value || '').toLowerCase();
  const brand = filter?.value || 'all';
  let shown = 0;
  document.querySelectorAll('.product-card').forEach(card => {
    const matches = (brand === 'all' || card.dataset.brand === brand) &&
      (card.dataset.name.toLowerCase().includes(term) || card.dataset.brand.toLowerCase().includes(term));
    card.hidden = !matches;
    if (matches) shown++;
  });
  const empty = document.getElementById('emptyState');
  if (empty) empty.hidden = shown !== 0;
}
search?.addEventListener('input', filterProducts);
filter?.addEventListener('change', filterProducts);

const modelField = document.getElementById('modelField');
if (modelField) {
  const model = new URLSearchParams(location.search).get('model');
  if (model) modelField.value = model;
}
const form = document.getElementById('contactForm');
form?.addEventListener('submit', event => {
  event.preventDefault();
  // Replace this with the store's real enquiry email before launch.
  const storeEmail = 'YOUR-STORE-EMAIL@example.com';
  const data = new FormData(form);
  const subject = encodeURIComponent('Mobile enquiry - S.L.P MOBILES');
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterested model: ${data.get('model')}\n\nMessage:\n${data.get('message')}`);
  if (storeEmail.includes('YOUR-STORE-EMAIL')) {
    document.getElementById('formNote').textContent = 'Setup needed: open script.js and replace YOUR-STORE-EMAIL@example.com with your store email address.';
    return;
  }
  location.href = `mailto:${storeEmail}?subject=${subject}&body=${body}`;
});