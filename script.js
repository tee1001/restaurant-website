const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !expanded);
  });

  nav.querySelectorAll('a').forEach((link) => {
    if (link.pathname === window.location.pathname) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const subject = encodeURIComponent(`Website enquiry: ${formData.get('subject')}`);
    const body = encodeURIComponent(
      `Name: ${formData.get('name')}\nReply email: ${formData.get('email')}\n\n${formData.get('message')}`
    );
    window.location.href = `mailto:kangwateddy00@gmail.com?subject=${subject}&body=${body}`;
  });
}
