const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open'); menuToggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('inquiryForm');
const steps = [...document.querySelectorAll('.form-step')];
const stepTitle = document.getElementById('stepTitle');
const stepCount = document.getElementById('stepCount');
const progressBar = document.getElementById('progressBar');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const formError = document.getElementById('formError');
const titles = ['Let’s get to know you', 'Tell us about your business', 'What do you need help with?', 'A few project details'];
let currentStep = 0;
function renderStep() {
  steps.forEach((step, i) => step.classList.toggle('active', i === currentStep));
  stepTitle.textContent = titles[currentStep];
  stepCount.textContent = `0${currentStep + 1} / 04`;
  progressBar.style.width = `${(currentStep + 1) * 25}%`;
  prevBtn.disabled = currentStep === 0;
  nextBtn.hidden = currentStep === steps.length - 1;
  submitBtn.hidden = currentStep !== steps.length - 1;
  formError.textContent = '';
}
function validateCurrentStep() {
  const fields = [...steps[currentStep].querySelectorAll('input,select,textarea')].filter(el => el.type !== 'checkbox' || el.required);
  for (const field of fields) {
    if (field.type === 'checkbox') continue;
    if (!field.checkValidity()) { field.reportValidity(); return false; }
  }
  if (currentStep === 2 && !form.querySelector('input[name="services"]:checked')) {
    formError.textContent = 'Please select at least one service so we know how to help.'; return false;
  }
  return true;
}
nextBtn.addEventListener('click', () => { if (!validateCurrentStep()) return; currentStep = Math.min(currentStep + 1, steps.length - 1); renderStep(); });
prevBtn.addEventListener('click', () => { currentStep = Math.max(currentStep - 1, 0); renderStep(); });
function updateConditionalFields() {
  const selected = [...form.querySelectorAll('input[name="services"]:checked')].map(el => el.value);
  document.getElementById('appFields').classList.toggle('visible', selected.some(s => ['Mobile app','Web application'].includes(s)));
  document.getElementById('marketingFields').classList.toggle('visible', selected.some(s => ['SEO','Digital marketing'].includes(s)));
}
form.querySelectorAll('input[name="services"]').forEach(input => input.addEventListener('change', updateConditionalFields));
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  const wanted = link.dataset.service;
  const match = [...form.querySelectorAll('input[name="services"]')].find(input => input.value.toLowerCase().includes(wanted.toLowerCase().split(' ')[0]));
  if (match) { match.checked = true; updateConditionalFields(); }
}));
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!validateCurrentStep()) return;
  const consent = form.querySelector('input[name="privacy_consent"]');
  if (currentStep === 3 && !consent.checked) { consent.reportValidity(); return; }
  submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; formError.textContent = '';
  try {
    const formData = new FormData(form);
    const encoded = new URLSearchParams();
    for (const [key, value] of formData.entries()) encoded.append(key, value);
    const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: encoded.toString() });
    if (!response.ok) throw new Error('Submission failed');
    window.location.href = '/thank-you.html';
  } catch (error) {
    formError.textContent = 'We could not send your enquiry. Please check your connection and try again.';
    submitBtn.disabled = false; submitBtn.innerHTML = 'Send enquiry <span>↗</span>';
  }
});
renderStep();
