// CONFIGURAÇÃO: coloque aqui o e-mail comercial da Aenex quando ele estiver definido.
const AENEX_CONTACT_EMAIL = '';

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#service').value = link.dataset.service;
}));

document.querySelector('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Novo contato pelo site Aenex — ${data.get('service')}`);
  const body = encodeURIComponent(
    `Nome: ${data.get('name')}\nE-mail: ${data.get('email')}\nServiço: ${data.get('service')}\n\nProjeto:\n${data.get('message') || 'Não informado'}`
  );
  if (!AENEX_CONTACT_EMAIL) {
    document.querySelector('#formHint').textContent = 'O formulário está pronto. Para ativar o envio, adicione o e-mail comercial em AENEX_CONTACT_EMAIL no arquivo script.js.';
    return;
  }
  window.location.href = `mailto:${AENEX_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
