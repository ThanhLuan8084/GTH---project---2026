// Contact form validation and simple UX
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formStatus = document.getElementById('formStatus');

  // Allow Unicode letters (including Vietnamese) for name
  const nameRegex = /^[\p{L}\s'.-]{2,}$/u;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(el) { el.classList.remove('hidden'); }
  function hideError(el) { el.classList.add('hidden'); }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (!nameRegex.test(nameInput.value.trim())) {
      showError(nameError); valid = false;
    } else { hideError(nameError); }

    if (!emailRegex.test(emailInput.value.trim())) {
      showError(emailError); valid = false;
    } else { hideError(emailError); }

    if (messageInput.value.trim().length < 5) {
      showError(messageError); valid = false;
    } else { hideError(messageError); }

    if (!valid) {
      formStatus.className = 'text-sm text-red-600';
      formStatus.textContent = 'Vui lòng sửa các lỗi ở trên.';
      formStatus.classList.remove('hidden');
      return;
    }

    // Simulate send
    formStatus.className = 'text-sm text-green-600';
    formStatus.textContent = 'Cám ơn! Thông tin của bạn đã được ghi nhận.';
    formStatus.classList.remove('hidden');

    // Clear form after success
    form.reset();
    setTimeout(() => { formStatus.classList.add('hidden'); }, 5000);
  });
});
