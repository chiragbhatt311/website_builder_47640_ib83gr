document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for contacting Launch Coffee! We will get back to you soon.');
    form.reset();
  });
});