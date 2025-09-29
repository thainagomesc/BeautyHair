// Quiz page logic (UTF-8, textos normalizados)
document.addEventListener('DOMContentLoaded', function () {
  // Quiz Data
  const quizQuestions = [
    {
      id: 1,
      question: 'Qual é o seu tipo de cabelo?',
      options: [
        { value: 'liso', text: 'Liso', emoji: '🧴' },
        { value: 'ondulado', text: 'Ondulado', emoji: '🌊' },
        { value: 'cacheado', text: 'Cacheado', emoji: '🌀' },
        { value: 'crespo', text: 'Crespo', emoji: '✨' }
      ]
    },
    {
      id: 2,
      question: 'Como está a condição atual do seu cabelo?',
      options: [
        { value: 'ressecado', text: 'Ressecado', emoji: '💧' },
        { value: 'oleoso', text: 'Oleoso', emoji: '🛢️' },
        { value: 'misto', text: 'Misto', emoji: '⚖️' },
        { value: 'normal', text: 'Normal', emoji: '🙂' }
      ]
    },
    {
      id: 3,
      question: 'Você fez algum procedimento químico recentemente?',
      options: [
        { value: 'progressiva', text: 'Progressiva', emoji: '💆‍♀️' },
        { value: 'tintura', text: 'Tintura', emoji: '🎨' },
        { value: 'relaxamento', text: 'Relaxamento', emoji: '🧴' },
        { value: 'nenhum', text: 'Nenhum', emoji: '❌' }
      ]
    },
    {
      id: 4,
      question: 'Com que frequência você lava o cabelo?',
      options: [
        { value: 'diario', text: 'Todo dia', emoji: '📅' },
        { value: 'alternado', text: 'Dia sim, dia não', emoji: '🔁' },
        { value: '2-3x', text: '2-3x por semana', emoji: '2️⃣' },
        { value: '1x', text: '1x por semana', emoji: '1️⃣' }
      ]
    },
    {
      id: 5,
      question: 'Qual é o principal problema do seu cabelo?',
      options: [
        { value: 'ressecamento', text: 'Ressecamento', emoji: '💧' },
        { value: 'quebra', text: 'Quebra/Queda', emoji: '✂️' },
        { value: 'sem-brilho', text: 'Sem brilho', emoji: '✨' },
        { value: 'frizz', text: 'Frizz', emoji: '⚡' }
      ]
    },
    {
      id: 6,
      question: 'Que produtos você mais usa atualmente?',
      options: [
        { value: 'basicos', text: 'Shampoo e condicionador', emoji: '🧴' },
        { value: 'mascara', text: 'Máscaras de tratamento', emoji: '🫙' },
        { value: 'oleos', text: 'Óleos capilares', emoji: '🛢️' },
        { value: 'leave-in', text: 'Leave-in e cremes', emoji: '🧴' }
      ]
    },
    {
      id: 7,
      question: 'Quanto tempo você tem para cuidar do cabelo por semana?',
      options: [
        { value: 'pouco', text: 'Menos de 1 hora', emoji: '⏱️' },
        { value: 'moderado', text: '1-3 horas', emoji: '🕒' },
        { value: 'bastante', text: '3-5 horas', emoji: '🕔' },
        { value: 'muito', text: 'Mais de 5 horas', emoji: '🕕' }
      ]
    }
  ];

  let currentQuestion = 0;
  let userAnswers = {};
  let userProfile = {};

  function showQuestion(questionIndex) {
    const question = quizQuestions[questionIndex];
    const progressPercent = ((questionIndex + 1) / quizQuestions.length) * 100;

    document.getElementById('progress-fill').style.width = progressPercent + '%';
    document.getElementById('question-title').textContent = question.question;
    document.getElementById('question-counter').textContent = `${questionIndex + 1} de ${quizQuestions.length}`;

    const optionsGrid = document.getElementById('options-grid');
    optionsGrid.innerHTML = '';

    question.options.forEach(option => {
      const optionCard = document.createElement('div');
      optionCard.className = 'option-card';
      optionCard.dataset.value = option.value;
      optionCard.innerHTML = `
        <span class="option-emoji">${option.emoji}</span>
        <div>${option.text}</div>
      `;
      optionCard.onclick = () => selectOption(option.value, optionCard);
      optionsGrid.appendChild(optionCard);
    });

    document.getElementById('prev-btn').disabled = questionIndex === 0;
    document.getElementById('next-btn').disabled = true;
  }

  function selectOption(value, element) {
    document.querySelectorAll('.option-card').forEach(card => card.classList.remove('selected'));
    element.classList.add('selected');
    userAnswers[quizQuestions[currentQuestion].id] = value;
    document.getElementById('next-btn').disabled = false;
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      currentQuestion--;
      showQuestion(currentQuestion);
    }
  }

  function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion++;
      showQuestion(currentQuestion);
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    document.getElementById('quiz-container').classList.remove('active');
    document.getElementById('loading').classList.remove('hidden');
    setTimeout(() => {
      analyzeProfile();
      showResults();
    }, 1200);
  }

  function analyzeProfile() {
    const hairType = userAnswers[1];
    const condition = userAnswers[2];
    const treatment = userAnswers[3];
    const washFreq = userAnswers[4];
    const mainProblem = userAnswers[5];
    const currentProducts = userAnswers[6];
    const timeAvailable = userAnswers[7];

    let profileType = '';
    let description = '';
    let schedule = {};

    if (condition === 'ressecado' || mainProblem === 'ressecamento') {
      profileType = 'Cabelo necessita de hidratação intensa';
      description = 'Seu cabelo está ressecado e precisa de hidratação frequente com máscaras e óleos nutritivos.';
      schedule = { hidratacao: 3, nutricao: 1, reconstrucao: 0.5 };
    } else if (mainProblem === 'quebra' || treatment === 'tintura') {
      profileType = 'Cabelo danificado — Reconstrução prioritária';
      description = 'Seu cabelo precisa de reconstrução proteica para fortalecer os fios e reduzir a quebra.';
      schedule = { hidratacao: 2, nutricao: 1, reconstrucao: 1.5 };
    } else if (condition === 'oleoso') {
      profileType = 'Cabelo oleoso — Equilíbrio e limpeza';
      description = 'Seu cabelo produz oleosidade excessiva. Foque em produtos que equilibrem sem ressecar.';
      schedule = { hidratacao: 1.5, nutricao: 0.5, reconstrucao: 0.5 };
    } else {
      profileType = 'Cabelo balanceado — Manutenção';
      description = 'Seu cabelo está em bom estado! Mantenha com um cronograma equilibrado.';
      schedule = { hidratacao: 2, nutricao: 1, reconstrucao: 1 };
    }

    if (timeAvailable === 'pouco') {
      schedule.hidratacao = Math.max(1, schedule.hidratacao - 0.5);
      schedule.nutricao = Math.max(0.5, schedule.nutricao - 0.5);
      schedule.reconstrucao = Math.max(0.5, schedule.reconstrucao - 0.5);
    }

    userProfile = {
      hairType,
      condition,
      treatment,
      washFreq,
      mainProblem,
      currentProducts,
      timeAvailable,
      profileType,
      description,
      schedule,
      generatedAt: new Date().toISOString()
    };
  }

  function showResults() {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('results-container').classList.add('active');
    document.getElementById('profile-type').textContent = userProfile.profileType;
    document.getElementById('profile-description').textContent = userProfile.description;
    displayProfileInfo();
    generateCalendar();
    showProductRecommendations();
  }

  function displayProfileInfo() {
    const profileDiv = document.getElementById('user-profile');
    const profileLabels = {
      hairType: 'Tipo de Cabelo',
      condition: 'Condição',
      treatment: 'Último Tratamento',
      washFreq: 'Frequência de Lavagem',
      mainProblem: 'Principal Problema',
      currentProducts: 'Produtos atuais',
      timeAvailable: 'Tempo disponível'
    };

    const entries = [
      ['hairType', userProfile.hairType],
      ['condition', userProfile.condition],
      ['treatment', userProfile.treatment],
      ['washFreq', userProfile.washFreq],
      ['mainProblem', userProfile.mainProblem],
      ['currentProducts', userProfile.currentProducts],
      ['timeAvailable', userProfile.timeAvailable]
    ];
    profileDiv.innerHTML = entries
      .filter(([, v]) => v)
      .map(([k, v]) => `<div><strong>${profileLabels[k]}:</strong> ${v}</div>`)
      .join('');
  }

  function generateCalendar() {
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';
    const totalDays = 28;
    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement('div');
      cell.className = 'calendar-day';
      cell.textContent = day;
      // Distribuição simples baseada no perfil
      if (day % 7 === 2) cell.classList.add('hidratacao');
      if (day % 7 === 5) cell.classList.add('nutricao');
      if (day % 14 === 13) cell.classList.add('reconstrucao');
      grid.appendChild(cell);
    }
  }

  function showProductRecommendations() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    const products = [
      { name: 'Máscara Hidratante', desc: 'Reposição de água para fios ressecados.' },
      { name: 'Óleo Nutritivo', desc: 'Nutrição e brilho para os cabelos.' },
      { name: 'Ampola de Queratina', desc: 'Reconstrução proteica para reduzir a quebra.' }
    ];
    products.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `<div class="product-image">${p.name}</div><div class="product-info"><p>${p.desc}</p></div>`;
      grid.appendChild(card);
    });
  }

  // Expose controls
  window.previousQuestion = previousQuestion;
  window.nextQuestion = nextQuestion;
  window.restartQuiz = function() { currentQuestion = 0; userAnswers = {}; showQuestion(0); document.getElementById('results-container').classList.remove('active'); document.getElementById('quiz-container').classList.add('active'); };
  window.saveProfile = function() { alert('Perfil salvo localmente.'); localStorage.setItem('beautyHairProfile', JSON.stringify(userProfile)); };

  // Init
  showQuestion(0);
});

