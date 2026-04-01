document.addEventListener('DOMContentLoaded', () => {

  // Seletores do Timer
  const pomodoro = document.getElementById('pomodoro');
  const shortBreak = document.getElementById('short-break');
  const longBreak = document.getElementById('long-break');

  let pomodoroDuration = 25;
  let shortBreakDuration = 5;
  let longBreakDuration = 15;

  let timer = document.querySelector('.timer');
  let startButton = document.getElementById('start-button');
  let pauseButton = document.getElementById('pause-button');
  const ring = new Audio('./assets/ring.mp3');

  let minutes = document.querySelector('.minutes');
  let seconds = document.querySelector('.seconds');
  let progressPercentage = document.getElementById('progress-percentage');
  let progressIndicator = document.getElementById('progress-indicator');

  let totalSeconds = 0;
  let initialTotalSeconds = 0;
  let interval;
  let isPaused = false;
  let pomodoroCount = 0; // Acompanha o número de sessões Pomodoro concluídas

  const resetTimerUI = () => {
    clearInterval(interval);
    clearInterval(quoteInterval);
    isPaused = true;
    startButton.classList.add('visible'); 
    pauseButton.classList.remove('visible'); 
    progressPercentage.innerText = '0%';
    progressIndicator.style.width = '0%';
    timer.classList.remove('visible'); 
  };

  const selectTimer = (selectedTimer) => {
    pomodoro.classList.remove('timer-selected');
    shortBreak.classList.remove('timer-selected');
    longBreak.classList.remove('timer-selected');

    selectedTimer.classList.add('timer-selected');
    updateQuoteVisibility(); 
  };

  const selectPomodoro = () => {
    resetTimerUI();
    hideQuote();
    selectTimer(pomodoro);

    setTimeout(() => {
      timer.classList.add('visible'); 

      minutes.innerHTML = `${pomodoroDuration}`.padStart(2, '0');
      seconds.innerHTML = '00';

      totalSeconds = pomodoroDuration * 60;
      initialTotalSeconds = totalSeconds;

      startQuoteRotation(pomodoroQuotes);
    }, 200); 
  };

  const selectShortBreak = () => {
    resetTimerUI();
    hideQuote();
    selectTimer(shortBreak);

    setTimeout(() => {
      timer.classList.add('visible');

      minutes.innerHTML = `${shortBreakDuration}`.padStart(2, '0');
      seconds.innerHTML = '00';

      totalSeconds = shortBreakDuration * 60;
      initialTotalSeconds = totalSeconds;

      startQuoteRotation(shortBreakQuotes);
    }, 200); 
  };

  const selectLongBreak = () => {
    resetTimerUI();
    hideQuote();
    selectTimer(longBreak);

    setTimeout(() => {
      timer.classList.add('visible');

      minutes.innerHTML = `${longBreakDuration}`.padStart(2, '0');
      seconds.innerHTML = '00';

      totalSeconds = longBreakDuration * 60;
      initialTotalSeconds = totalSeconds;

      startQuoteRotation(longBreakQuotes);
    }, 200); 
  };

  pomodoro.addEventListener('click', selectPomodoro);
  shortBreak.addEventListener('click', selectShortBreak);
  longBreak.addEventListener('click', selectLongBreak);

  // Funcionalidade do Timer
  const progressBar = document.getElementById('progress-bar');

  const pomodoroMessages = [
    "Você concluiu uma unidade de trabalho focado. Kier sorri para você.",
    "Os números estão satisfeitos. Você pode descansar… brevemente.",
    "Seu esforço não passou despercebido. Um alívio foi sancionado.",
    "Você honrou o pacto de diligência. Um curto descanso te aguarda."
  ];

  const breakMessages = [
    "Recalibragem completa. Retorne ao seu propósito.",
    "Seu momento de gentileza expirou. Por favor, prossiga.",
    "Bem-vindo de volta. O trabalho sentiu sua falta.",
    "Seu 'outie' confiou a você este dever. Honre-o."
  ];

  const startTimer = () => {
    startButton.classList.remove('visible');
    pauseButton.classList.add('visible');
    progressBar.classList.add('visible');

    if (isPaused) {
      isPaused = false;
    } else {
      totalSeconds = initialTotalSeconds;
    }

    interval = setInterval(() => {
      totalSeconds--;

      let mins = Math.floor(totalSeconds / 60);
      let secs = totalSeconds % 60;

      minutes.innerHTML = mins.toString().padStart(2, '0');
      seconds.innerHTML = secs.toString().padStart(2, '0');

      let progress = Math.floor(((initialTotalSeconds - totalSeconds) / initialTotalSeconds) * 100);
      progressPercentage.innerText = `${progress}%`;
      progressIndicator.style.width = `${progress}%`;

      if (totalSeconds === 0) {
        clearInterval(interval);
        ring.play();
        showNotification();
      }
    }, 1000);
  };

  ring.addEventListener('error', () => {
    console.error('Falha ao carregar o som do alarme.');
  });

  const pauseTimer = () => {
    startButton.classList.add('visible');
    pauseButton.classList.remove('visible');
    clearInterval(interval);
    isPaused = true;
  };

  const showNotification = () => {
    if (Notification.permission === "granted") {
      let message;
      // Verificação ajustada para quando o tempo chega a zero
      if (totalSeconds === 0 && pomodoro.classList.contains('timer-selected')) {
        message = pomodoroMessages[pomodoroCount % pomodoroMessages.length];
        pomodoroCount++;
      } else {
        message = breakMessages[Math.floor(Math.random() * breakMessages.length)];
      }
      new Notification("Timer Concluído", {
        body: message,
      });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          showNotification();
        }
      });
    }
  };

  startButton.addEventListener('click', startTimer);
  pauseButton.addEventListener('click', pauseTimer);

  Notification.requestPermission();

  // Gerador de Frases
  let quoteInterval;
  let currentQuoteIndex = 0;

  const quoteText = document.getElementById('quote');
  const quoteAuthor = document.getElementById('quote-author');

  const pomodoroQuotes = [
    { text: "Um aperto de mão está disponível mediante solicitação.", author: "Sra. Cobel" },
    { text: "Cada vez que você se encontra aqui, é porque escolheu voltar.", author: "Mark S." },
    { text: "Não, eu não acho que a ruptura nos divide. Acho que ela nos une.", author: "Helly R." },
    { text: "Seu pedido de demissão foi negado.", author: "Sra. Cobel" },
    { text: "Meus deltoides estão embaraçosamente bons hoje. Meu 'outie' com certeza faz shows de fisiculturismo.", author: "Dylan G." },
    { text: "O trabalho é misterioso e importante.", author: "Mark S." },
    { text: "Ei, eu sei que este tem sido um trimestre difícil. Vou ver se consigo alguns benefícios especiais para você.", author: "Sr. Milchick" },
    { text: "Ok, crianças. Vamos descobrir o que tem para o jantar.", author: "Irving B." }
  ];

  const shortBreakQuotes = [
    { text: "Tire um momento. A pausa é uma gentileza.", author: "Sra. Casey" },
    { text: "Você se sente em paz. Você se sente descansado. Você se sente feliz.", author: "Sra. Casey" },
    { text: "Você recebeu uma pausa de bem-estar. Aproveite.", author: "Sra. Cobel" }
  ];

  const longBreakQuotes = [
    { text: "Seu 'Outie' é gentil. Seu 'Outie' alegrou o dia das pessoas apenas sorrindo.", author: "Sra. Casey" },
    { text: "Você será revigorado para a empresa.", author: "Sr. Milchick" },
    { text: "Mediante solicitação, também posso realizar um abraço.", author: "Sra. Casey" }
  ];

  const displayQuote = (quote) => {
    if (quoteText && quoteAuthor) { 
      quoteText.textContent = `“${quote.text}”`;
      quoteAuthor.textContent = quote.author;
      quoteText.classList.add('visible');
      quoteAuthor.classList.add('visible');
    }
  };

  const hideQuote = () => {
    if (quoteText && quoteAuthor) {
      quoteText.classList.remove('visible');
      quoteAuthor.classList.remove('visible');
    }
  };

  const startQuoteRotation = (quotes) => {
    if (settingsContent.classList.contains('visible')) {
      return; 
    } else {
      hideQuote(); 
      currentQuoteIndex = 0;
      displayQuote(quotes[currentQuoteIndex]);

      quoteInterval = setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        displayQuote(quotes[currentQuoteIndex]);
      }, 20000); 
    }
  };

  const settingsLink = document.getElementById('settings');
  const closeButton = document.getElementById('close-button');
  const settingsContent = document.getElementById('settings-content');

  const stopQuoteRotation = () => {
    clearInterval(quoteInterval); 
    hideQuote(); 
  };

  const toggleQuoteVisibility = (visible) => {
    if (visible) {
      quoteText.classList.add('visible');
      quoteAuthor.classList.add('visible');
    } else {
      quoteText.classList.remove('visible');
      quoteAuthor.classList.remove('visible');
    }
  };

  const isTimerSelected = () => {
    return document.querySelector('.timer-selected') !== null;
  };

  const updateQuoteVisibility = () => {
    const settingsHidden = !settingsContent.classList.contains('visible');
    const timerSelected = isTimerSelected();
    toggleQuoteVisibility(settingsHidden && timerSelected);
  };

  settingsLink.addEventListener('click', (event) => {
    event.preventDefault(); 
    if (settingsContent.classList.contains('visible')) {
      settingsContent.classList.remove('visible');
      settingsContent.setAttribute('aria-hidden', 'true');
      settingsLink.classList.remove('settings-link-selected');
      settingsContent.querySelectorAll('button, [tabindex="0"]').forEach(el => el.blur());
      updateQuoteVisibility(); 
    } else {
      settingsContent.classList.add('visible');
      settingsLink.classList.add('settings-link-selected');
      settingsContent.setAttribute('aria-hidden', 'false');
      stopQuoteRotation(); 
    }
  });

  closeButton.addEventListener('click', () => {
    settingsContent.classList.remove('visible');
    settingsContent.setAttribute('aria-hidden', 'true');
    settingsLink.classList.remove('settings-link-selected');
    settingsContent.querySelectorAll('button, [tabindex="0"]').forEach(el => el.blur());
    updateQuoteVisibility(); 
  });

  // Mudança de Tema
  let currentTheme = 'green-light-theme-set'; 

  const applyTheme = (theme) => {
    document.documentElement.classList.remove('green-light-theme-set', 'blue-light-theme-set', 'green-dark-theme-set', 'blue-dark-theme-set');
    document.documentElement.classList.add(theme);
    currentTheme = theme;
  };

  document.getElementById('green-light-theme').addEventListener('click', () => applyTheme('green-light-theme-set'));
  document.getElementById('blue-light-theme').addEventListener('click', () => applyTheme('blue-light-theme-set'));
  document.getElementById('green-dark-theme').addEventListener('click', () => applyTheme('green-dark-theme-set'));
  document.getElementById('blue-dark-theme').addEventListener('click', () => applyTheme('blue-dark-theme-set'));

  const inputs = document.querySelectorAll('#pomodoroInput, #shortBreakInput, #longBreakInput');

  inputs.forEach((input) => {
    input.addEventListener('input', (e) => {
      let digitsOnly = e.target.value.replace(/[^\d]/g, '');
      if (digitsOnly.length > 2) {
        digitsOnly = digitsOnly.slice(0, 2);
      }
      if (e.target.value !== digitsOnly) {
        e.target.value = digitsOnly;
      }
    });
  });

  document.getElementById('save-button').addEventListener('click', () => {
    const newPomodoro = parseInt(document.getElementById('pomodoroInput').value);
    const newShortBreak = parseInt(document.getElementById('shortBreakInput').value);
    const newLongBreak = parseInt(document.getElementById('longBreakInput').value);

    if (
      Number.isInteger(newPomodoro) && newPomodoro >= 1 && newPomodoro <= 60 &&
      Number.isInteger(newShortBreak) && newShortBreak >= 1 && newShortBreak <= 30 &&
      Number.isInteger(newLongBreak) && newLongBreak >= 1 && newLongBreak <= 60
    ) {
      pomodoroDuration = newPomodoro;
      shortBreakDuration = newShortBreak;
      longBreakDuration = newLongBreak;

      localStorage.setItem('theme', currentTheme); 

      alert("Configurações salvas!"); 

      settingsContent.classList.remove('visible');
      settingsContent.setAttribute('aria-hidden', 'true');
      settingsLink.classList.remove('settings-link-selected');

      if (isTimerSelected()) {
        if (pomodoro.classList.contains('timer-selected')) {
          selectPomodoro(); 
        } else if (shortBreak.classList.contains('timer-selected')) {
          selectShortBreak(); 
        } else if (longBreak.classList.contains('timer-selected')) {
          selectLongBreak(); 
        }
      }
    } else {
      alert("Por favor, insira números válidos para todos os campos.");
    }
  });

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  }

});