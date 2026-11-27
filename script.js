const modal = document.getElementById('modal');
const input = document.getElementById('codeInput');
const result = document.getElementById('result');

function openModal() {
  modal.classList.add('active');
  input.value = '';
  result.textContent = '';
  result.className = 'result';
  setTimeout(() => input.focus(), 100);
}

function closeModal() {
  modal.classList.remove('active');
}

function checkCode() {
  const code = input.value.trim();

  if (code === '6553') {
    result.textContent = 'Доступ дозволено ✅';
    result.className = 'result success';
  } else {
    result.textContent = 'Невірний код ❌';
    result.className = 'result error';
  }
}

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkCode();
});