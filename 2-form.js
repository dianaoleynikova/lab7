// ЛР №7, завдання 2. Форма зворотного зв'язку з локальним сховищем.
// Умова:
//  - об'єкт formData поза функціями: { email: "", message: "" };
//  - делегування події input на формі: оновлювати formData і записувати його
//    в localStorage під ключем "feedback-form-state";
//  - при завантаженні сторінки, якщо в сховищі є дані, заповнити форму і formData;
//  - перед відправленням перевірити, що обидва поля заповнені, інакше
//    alert "Fill please all fields";
//  - при успішному сабміті вивести formData у консоль, очистити сховище,
//    formData і поля форми.
const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');
let formData = { email: '', message: '' };

// заповнення форми при завантаженні
function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return;
  }
  try {
    const saved = JSON.parse(raw);
    formData.email = saved.email ?? '';
    formData.message = saved.message ?? '';
    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

// делегування: слухач input на всій формі
form.addEventListener('input', (event) => {
  const { name, value } = event.target;
  if (name !== 'email' && name !== 'message') {
    return;
  }
  formData[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem(STORAGE_KEY);
  formData = { email: '', message: '' };
  form.reset();
});

loadFromStorage();
