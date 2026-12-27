'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const search = document.querySelector('#restaurant-search');
  search?.addEventListener('submit', event => {
    event.preventDefault();
    const term = search.querySelector('[name=q]').value.trim();
    const destination = new URL('restaurants.html', window.location.href);
    destination.searchParams.set('q', term);
    window.location.href = destination.href;
  });
  const photos = [...document.querySelectorAll('img[id^=resImg]')];
  if (photos.length) {
    const term = new URLSearchParams(window.location.search).get('q')?.trim().toLowerCase() || '';
    const result = document.createElement('p');
    result.setAttribute('role','status');
    let count = 0;
    photos.forEach(photo => {
      const visible = !term || photo.alt.toLowerCase().includes(term);
      photo.hidden = !visible;
      if (!visible) photo.style.display = 'none';
      else count++;
      if (!photo.title) photo.title = photo.alt;
    });
    result.textContent = term ? count + ' restaurant photo(s) matching "' + term + '".' : count + ' restaurant photos.';
    photos[0].parentElement.parentElement.before(result);
    const reset = document.createElement('a');
    reset.href = 'restaurants.html';
    reset.textContent = 'Show all restaurants';
    result.after(reset);
  }
  for (const [formId,statusId,message] of [
    ['demo-signup','signup-status','Preview complete. No account was created.'],
    ['demo-contact','contact-status','Preview complete. No message was sent.']
  ]) {
    document.getElementById(formId)?.addEventListener('submit', event => {
      event.preventDefault();
      document.getElementById(statusId).textContent = message;
      event.target.reset();
    });
  }
});
