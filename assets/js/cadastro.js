// Cadastro page logic (validation + CEP + mock backend)
document.addEventListener('DOMContentLoaded', function () {
  setupFormFormatting();
  setupValidation();
  const toggle = document.getElementById('toggle-email-form');
  const form = document.getElementById('registration-form');
  if (toggle && form) {
    toggle.addEventListener('click', () => {
      form.classList.toggle('hidden');
    });
  }
});

function setupFormFormatting() {
  document.getElementById('phone')?.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
    value = value.replace(/(\d)(\d{4})$/, '$1-$2');
    e.target.value = value;
  });
  document.getElementById('cpf')?.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = value;
  });
  document.getElementById('cep')?.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/^(\d{5})(\d)/, '$1-$2');
    e.target.value = value;
  });

  // Birthdate formatting dd/mm/aaaa
  document.getElementById('birthDate')?.addEventListener('input', function (e) {
    let v = e.target.value.replace(/\D/g, '');
    if (v.length > 8) v = v.slice(0, 8);
    v = v.replace(/(\d{2})(\d)/, '$1/$2');
    v = v.replace(/(\d{2})(\d)/, '$1/$2');
    e.target.value = v;
  });
}

function setupValidation() {
  const inputs = document.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('blur', validateField);
    input.addEventListener('input', clearError);
  });
}

function validateField(e) {
  const field = e.target;
  const value = field.value.trim();
  const fieldName = field.name;
  clearError(e);
  switch (fieldName) {
    case 'email':
      if (!isValidEmail(value)) showError(field, 'Email inválido');
      break;
    case 'cpf':
      if (!isValidCPF(value.replace(/\D/g, ''))) showError(field, 'CPF inválido');
      break;
    case 'phone':
      if (value.replace(/\D/g, '').length < 10) showError(field, 'Telefone deve ter pelo menos 10 dígitos');
      break;
    case 'confirmPassword':
      const password = document.getElementById('password').value;
      if (value !== password) showError(field, 'Senhas não conferem');
      break;
  }
}

function showError(field, message) {
  field.classList.add('error');
  const errorDiv = document.getElementById(field.name + '-error');
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
  }
}
function clearError(e) {
  const field = e.target;
  field.classList.remove('error', 'success');
  const errorDiv = document.getElementById(field.name + '-error');
  if (errorDiv) errorDiv.classList.remove('show');
}
function showSuccess(field) {
  field.classList.remove('error');
  field.classList.add('success');
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidCPF(cpf) {
  if (cpf.length !== 11 || /(\d)\1{10}/.test(cpf)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(cpf.charAt(i)) * (10 - i);
  let remainder = (sum * 10) % 11; if (remainder === 10 || remainder === 11) remainder = 0; if (remainder !== parseInt(cpf.charAt(9))) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(cpf.charAt(i)) * (11 - i);
  remainder = (sum * 10) % 11; if (remainder === 10 || remainder === 11) remainder = 0;
  return remainder === parseInt(cpf.charAt(10));
}

async function fetchAddressByCEP() {
  const cepField = document.getElementById('cep');
  const cep = cepField.value.replace(/\D/g, '');
  if (cep.length !== 8) return;
  const loading = document.getElementById('cep-loading');
  loading.style.display = 'block';
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();
    if (!data.erro) {
      document.getElementById('street').value = data.logradouro || '';
      document.getElementById('neighborhood').value = data.bairro || '';
      document.getElementById('city').value = data.localidade || '';
      document.getElementById('state').value = data.uf || '';
      showSuccess(cepField);
      document.getElementById('number').focus();
    } else {
      showError(cepField, 'CEP não encontrado');
    }
  } catch (error) {
    showError(cepField, 'Erro ao buscar CEP');
  } finally {
    loading.style.display = 'none';
  }
}
window.fetchAddressByCEP = fetchAddressByCEP;

async function signInWithGoogle() {
  try {
    console.log('Iniciando login com Google...');
    setTimeout(() => {
      const mockUser = { name: 'Maria Silva', email: 'maria@gmail.com', provider: 'google' };
      handleSocialLogin(mockUser);
    }, 1500);
  } catch (error) {
    console.error('Erro no login com Google:', error);
    alert('Erro ao fazer login com Google. Tente novamente.');
  }
}
async function signInWithApple() {
  try {
    console.log('Iniciando login com Apple...');
    setTimeout(() => {
      const mockUser = { name: 'Ana Costa', email: 'ana@icloud.com', provider: 'apple' };
      handleSocialLogin(mockUser);
    }, 1500);
  } catch (error) {
    console.error('Erro no login com Apple:', error);
    alert('Erro ao fazer login com Apple. Tente novamente.');
  }
}
function handleSocialLogin(userData) {
  console.log('Login social realizado:', userData);
  const socialUserData = { name: userData.name, email: userData.email, provider: userData.provider, socialLoginId: Date.now().toString(), registrationDate: new Date().toISOString() };
  saveUserToBackend(socialUserData);
  showSuccessMessage(`Bem-vinda, ${userData.name.split(' ')[0]}!`);
}
window.signInWithGoogle = signInWithGoogle;
window.signInWithApple = signInWithApple;

async function submitForm(event) {
  event.preventDefault();
  if (!validateForm()) return;
  const submitBtn = document.getElementById('submit-btn');
  const loading = document.getElementById('form-loading');
  submitBtn.style.display = 'none';
  loading.style.display = 'block';
  try {
    const formData = collectFormData();
    const result = await saveUserToBackend(formData);
    if (result.success) showSuccess();
    else throw new Error(result.message || 'Erro ao criar conta');
  } catch (error) {
    console.error('Erro ao criar conta:', error);
    alert(error.message || 'Erro ao criar conta. Tente novamente.');
    submitBtn.style.display = 'block';
    loading.style.display = 'none';
  }
}
window.submitForm = submitForm;

function validateForm() {
  let isValid = true;
  const requiredFields = ['firstName','lastName','email','phone','cpf','cep','street','number','neighborhood','city','state','password','confirmPassword'];
  requiredFields.forEach(fieldName => {
    const field = document.getElementById(fieldName);
    if (!field || !field.value.trim()) { showError(field, 'Campo obrigatório'); isValid = false; }
  });
  if (!document.getElementById('terms').checked) { alert('Você deve aceitar os Termos de Uso e Política de Privacidade'); isValid = false; }
  const email = document.getElementById('email').value; if (!isValidEmail(email)) { showError(document.getElementById('email'), 'Email inválido'); isValid = false; }
  const cpf = document.getElementById('cpf').value.replace(/\D/g, ''); if (!isValidCPF(cpf)) { showError(document.getElementById('cpf'), 'CPF inválido'); isValid = false; }
  const password = document.getElementById('password').value; const confirmPassword = document.getElementById('confirmPassword').value; if (password !== confirmPassword) { showError(document.getElementById('confirmPassword'), 'Senhas não conferem'); isValid = false; }
  return isValid;
}

function collectFormData() {
  const form = document.getElementById('registration-form');
  const formData = new FormData(form);
  return {
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    fullName: `${formData.get('firstName')} ${formData.get('lastName')}`,
    email: formData.get('email'),
    phone: formData.get('phone'),
    cpf: formData.get('cpf'),
    birthDate: formData.get('birthDate'),
    address: {
      cep: formData.get('cep'),
      street: formData.get('street'),
      number: formData.get('number'),
      complement: formData.get('complement') || '',
      neighborhood: formData.get('neighborhood'),
      city: formData.get('city'),
      state: formData.get('state'),
      fullAddress: `${formData.get('street')}, ${formData.get('number')}${formData.get('complement') ? ', ' + formData.get('complement') : ''}, ${formData.get('neighborhood')}, ${formData.get('city')} - ${formData.get('state')}, ${formData.get('cep')}`
    },
    newsletter: formData.get('newsletter') === 'on',
    termsAccepted: formData.get('terms') === 'on',
    registrationDate: new Date().toISOString(),
    provider: 'email',
    status: 'pending_verification',
    source: 'website'
  };
}

async function saveUserToBackend(userData) {
  try {
    await new Promise(resolve => setTimeout(resolve, 2000));
    const existingUsers = JSON.parse(localStorage.getItem('beautyHairUsers') || '[]');
    const emailExists = existingUsers.some(user => user.email === userData.email);
    if (emailExists) throw new Error('Este email já está cadastrado. Tente fazer login.');
    userData.id = Date.now().toString();
    userData.verificationToken = generateVerificationToken();
    existingUsers.push(userData);
    localStorage.setItem('beautyHairUsers', JSON.stringify(existingUsers));
    await sendVerificationEmail(userData);
    trackUserRegistration(userData);
    console.log('Usuário salvo com sucesso:', userData);
    return { success: true, user: userData };
  } catch (error) {
    console.error('Erro ao salvar usuário:', error);
    return { success: false, message: error.message };
  }
}

function generateVerificationToken() { return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15); }
async function sendVerificationEmail(userData) { console.log('Enviando email de verificação para:', userData.email); return true; }
function trackUserRegistration(userData) {
  console.log('Tracking registration:', { event: 'user_registration', provider: userData.provider, timestamp: userData.registrationDate, city: userData.address?.city, state: userData.address?.state });
}

function showSuccess() {
  document.getElementById('signup-form').style.display = 'none';
  document.getElementById('success-container').style.display = 'block';
}
function showSuccessMessage(message) {
  document.getElementById('signup-form').style.display = 'none';
  document.getElementById('success-container').style.display = 'block';
  document.querySelector('.success-title').textContent = message;
  document.querySelector('.success-message').textContent = 'Sua conta foi criada com sucesso! Agora você pode descobrir seu cronograma capilar personalizado.';
}

function showTerms() { alert('Termos de Uso:\n\n1. Ao usar nossos serviços, você concorda com estes termos.\n2. Seus dados serão protegidos conforme nossa Política de Privacidade.\n3. Você pode cancelar sua conta a qualquer momento.'); }
function showPrivacy() { alert('Política de Privacidade:\n\n1. Coletamos apenas dados necessários para personalizar sua experiência.\n2. Seus dados não serão vendidos a terceiros.\n3. Utilizamos cookies para melhorar nossos serviços.\n4. Você pode solicitar exclusão de seus dados a qualquer momento.'); }
function showLogin() { alert('Redirecionando para página de login...'); }
function goToQuiz() { window.location.href = './quiz.html'; }
window.showTerms = showTerms; window.showPrivacy = showPrivacy; window.showLogin = showLogin; window.goToQuiz = goToQuiz;

console.log('=== BeautyHair Signup System ===');
console.log('Funções disponíveis no console:');
console.log('- getAllUsers() - Lista todos os usuários');
console.log('- getUserStats() - Estatísticas dos usuários');
console.log('- exportUsers() - Exporta dados dos usuários');

function getAllUsers() { return JSON.parse(localStorage.getItem('beautyHairUsers') || '[]'); }
function getUserStats() {
  const users = getAllUsers();
  const stats = { total: users.length, providers: {}, states: {}, newsletter: 0, verified: 0 };
  users.forEach(user => {
    stats.providers[user.provider] = (stats.providers[user.provider] || 0) + 1;
    if (user.address?.state) stats.states[user.address.state] = (stats.states[user.address.state] || 0) + 1;
    if (user.newsletter) stats.newsletter++;
    if (user.status === 'verified') stats.verified++;
  });
  return stats;
}
function exportUsers() {
  const users = getAllUsers();
  const dataStr = JSON.stringify(users, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = `beauty-hair-users-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
}
window.getAllUsers = getAllUsers; window.getUserStats = getUserStats; window.exportUsers = exportUsers;
