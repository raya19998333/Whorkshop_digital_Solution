// Create starfield
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 150; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 3 + 's';
  star.style.animationDuration = Math.random() * 3 + 2 + 's';
  starsContainer.appendChild(star);
}

// Motivational messages in Arabic
const messages = {
  ai: [
    'مع الذكاء الاصطناعي، أنت تبني مستقبلاً حيث الآلات تفهم وتتعلم وتبتكر! 🤖✨',
    'البيانات هي النفط الجديد، وأنت المهندس الذي يحولها إلى رؤى قيمة! 📊🔥',
    'كل نموذج تدربه، كل خوارزمية تطورها، تقربنا من مستقبل أذكى! 🧠💡',
    'أنت تعلم الآلات كيف تفكر - هذه قوة خارقة حقيقية! 🦸‍♂️🎯',
    'في عالم البيانات، أنت الساحر الذي يحول الأرقام إلى معرفة! 🔮📈',
  ],
  web: [
    'كل سطر كود تكتبه هو لبنة في بناء الإنترنت المستقبلي! 💻🌐',
    'التطبيقات التي تبنيها اليوم قد تغير حياة الملايين غداً! 🚀✨',
    'أنت تحول الأفكار إلى واقع رقمي يمكن للعالم كله استخدامه! 🎨💡',
    'في كل مرة تحل مشكلة برمجية، تصبح مطوراً أقوى! 💪🔧',
    'واجهاتك الجميلة وأكوادك النظيفة تصنع تجارب استثنائية! 🎭⚡',
  ],
};

const nameInput = document.getElementById('name');
const trackRadios = document.querySelectorAll('input[name="track"]');
const submitBtn = document.getElementById('submitBtn');
const formSection = document.getElementById('form-section');
const messageSection = document.getElementById('message-section');
const motivationalMessage = document.getElementById('motivationalMessage');
const anotherBtn = document.getElementById('anotherBtn');
const resetBtn = document.getElementById('resetBtn');

let selectedTrack = null;
let userName = '';

// Enable submit button when both inputs are filled
function checkInputs() {
  userName = nameInput.value.trim();
  if (userName && selectedTrack) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
}

nameInput.addEventListener('input', checkInputs);

trackRadios.forEach((radio) => {
  radio.addEventListener('change', (e) => {
    selectedTrack = e.target.value;
    checkInputs();
  });
});

// Generate random message
function getRandomMessage(track) {
  const messageList = messages[track];
  const randomIndex = Math.floor(Math.random() * messageList.length);
  return messageList[randomIndex];
}

// Show motivational message with animation
submitBtn.addEventListener('click', () => {
  submitBtn.innerHTML = '<span class="loading"></span>جاري التحميل...';
  submitBtn.disabled = true;

  setTimeout(() => {
    const message = getRandomMessage(selectedTrack);
    motivationalMessage.textContent = `${userName}، ${message}`;
    formSection.style.display = 'none';
    messageSection.style.display = 'block';
  }, 800);
});

// Get another message
anotherBtn.addEventListener('click', () => {
  const message = getRandomMessage(selectedTrack);
  motivationalMessage.style.animation = 'none';
  setTimeout(() => {
    motivationalMessage.textContent = `${userName}، ${message}`;
    motivationalMessage.style.animation = 'messageEntry 0.6s ease-out';
  }, 10);
});

// Reset to form
resetBtn.addEventListener('click', () => {
  messageSection.style.display = 'none';
  formSection.style.display = 'block';
  submitBtn.innerHTML = 'احصل على رسالتك التحفيزية';
  nameInput.value = '';
  trackRadios.forEach((radio) => (radio.checked = false));
  selectedTrack = null;
  userName = '';
  submitBtn.disabled = true;
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      left: ${x}px;
      top: ${y}px;
      transform: translate(-50%, -50%) scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});
