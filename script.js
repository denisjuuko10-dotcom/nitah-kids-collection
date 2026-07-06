const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

const contactForms = document.querySelectorAll('.contact-form');

contactForms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.querySelector('input[name="name"]')?.value?.trim() || '';
    const email = form.querySelector('input[name="email"]')?.value?.trim() || '';
    const message = form.querySelector('textarea[name="message"]')?.value?.trim() || '';
    const subject = 'Order Request - Nitah Kids Collection';
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      message
    ];
    const mailtoLink = `mailto:anitahnasswa167@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoLink;
    window.setTimeout(() => {
      window.location.href = 'thankyou.html';
    }, 400);
  });
});
