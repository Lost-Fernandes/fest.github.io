// Data do Evento: 31 de Dezembro de 2025, 22:00:00 (Ajuste o ano, mês e dia conforme necessário)
// Observação: JavaScript conta os meses de 0 (Janeiro) a 11 (Dezembro).
const eventDate = new Date("December 31, 2025 22:00:00").getTime();

// Elementos HTML para exibir o tempo
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownMessageEl = document.getElementById('countdown-message');
const countdownTimerEl = document.getElementById('countdown');

// Função para formatar números (adiciona um zero à esquerda se for menor que 10)
function formatTime(time) {
    return time < 10 ? (`0${time}`) : time;
}

// Função de contagem regressiva
function updateCountdown() {
    // Pega a data e hora atuais
    const now = new Date().getTime();
    
    // Calcula a diferença de tempo (em milissegundos)
    const timeDifference = eventDate - now;

    // Constantes de tempo (em milissegundos)
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    if (timeDifference > 0) {
        // O evento ainda não começou
        
        // Calcula dias, horas, minutos e segundos restantes
        const days = Math.floor(timeDifference / day);
        const hours = Math.floor((timeDifference % day) / hour);
        const minutes = Math.floor((timeDifference % hour) / minute);
        const seconds = Math.floor((timeDifference % minute) / second);

        // Atualiza o HTML com os valores formatados
        daysEl.innerText = formatTime(days);
        hoursEl.innerText = formatTime(hours);
        minutesEl.innerText = formatTime(minutes);
        secondsEl.innerText = formatTime(seconds);
        
    } else {
        // O evento começou!
        
        // Esconde o timer e mostra a mensagem de início
        countdownTimerEl.classList.add('hidden');
        countdownMessageEl.classList.remove('hidden');
        
        // Limpa o intervalo para parar a contagem
        clearInterval(interval);
    }
}

// Inicia a contagem regressiva imediatamente
updateCountdown();

// Atualiza a contagem a cada 1 segundo (1000 milissegundos)
const interval = setInterval(updateCountdown, 1000);