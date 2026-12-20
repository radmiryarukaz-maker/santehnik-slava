document.getElementById('whatsapp-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name').toString().trim();
  const phone = data.get('phone').toString().trim();
  const issue = data.get('issue').toString();
  const details = data.get('details').toString().trim();
  const message = [
    'Здравствуйте, Слава!',
    `Меня зовут: ${name}`,
    `Мой телефон: +7 ${phone}`,
    `Что случилось: ${issue}`,
    details ? `Подробности: ${details}` : ''
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/77005940380?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
