/* ═══════════════════════════════════════════════════════════
   CARDS.JS — Flashcards interativos sobre The Amazing Digital Circus
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Dados dos cards ─── */
  const CARDS = [
    {
      color: 'cyan',
      icon: '🎪',
      question: 'Quem criou e é a showrunner de The Amazing Digital Circus?',
      answer: 'Gooseworx — a série foi criada por ela e produzida pela GLITCH Productions.'
    },
    {
      color: 'magenta',
      icon: '🤡',
      question: 'Qual é o nome da protagonista que acorda sem memória no Digital Circus?',
      answer: 'Pomni — ela é a personagem principal e a mais recente a entrar no circo.'
    },
    {
      color: 'green',
      icon: '🐰',
      question: 'Qual personagem é um coelho roxo sarcástico e frequentemente cruel com os outros?',
      answer: 'Jax — o coelho roxo é o personagem mais provocador e antagonista do grupo.'
    },
    {
      color: 'yellow',
      icon: '🎭',
      question: 'O que é a "Abstração" no universo do Digital Circus?',
      answer: 'É um processo irreversível que ocorre quando a mente de um humano se torna psicologicamente instável demais no mundo digital.'
    },
    {
      color: 'orange',
      icon: '🤖',
      question: 'Quem é o ringmaster do Digital Circus e qual é sua natureza?',
      answer: 'Caine — ele é uma inteligência artificial que controla o circo e tenta (à sua maneira) entreter os humanos presos.'
    },
    {
      color: 'purple',
      icon: '🪆',
      question: 'Qual personagem tem aparência de boneca de pano com remendos visíveis?',
      answer: 'Ragatha — sua aparência de ragdoll com patches reflete sua personalidade gentil e resistente.'
    },
    {
      color: 'red',
      icon: '👁️',
      question: 'Em qual plataforma o episódio piloto foi lançado em outubro de 2023?',
      answer: 'YouTube — o piloto foi lançado no canal da GLITCH Productions e viralizou rapidamente.'
    },
    {
      color: 'cyan',
      icon: '🫧',
      question: 'Quem é Bubble e qual é seu papel no Digital Circus?',
      answer: 'Bubble é uma bolha falante, assistente de Caine. Ele é uma IA leal, porém ingênua, que ajuda a limpar e anunciar aventuras.'
    },
    {
      color: 'green',
      icon: '🎀',
      question: 'Qual personagem é feita de fitas e possui duas máscaras — uma feliz e uma triste?',
      answer: 'Gangle — ela é uma humanóide de fitas que expressa emoções através de suas máscaras de comédia e tragédia.'
    },
    {
      color: 'magenta',
      icon: '🔲',
      question: 'Qual personagem é composta por formas geométricas coloridas e pode reorganizar seu próprio corpo?',
      answer: 'Zooble — ela é formada por peças geométricas intercambiáveis e tem uma personalidade direta e impaciente.'
    },
    {
      color: 'yellow',
      icon: '♟️',
      question: 'Qual personagem mais antiga do circo está sempre paranóica e se esconde em uma caixa?',
      answer: 'Kinger — o rei de xadrez gigante é o personagem que está no circo há mais tempo e sofre de ansiedade extrema.'
    },
    {
      color: 'orange',
      icon: '🎠',
      question: 'Qual estilo de animação a série utiliza, remetendo aos visuais dos anos 90 e 2000?',
      answer: '3D CGI — o visual remete intencionalmente às animações 3D primitivas da virada do milênio, criando uma estética estranha e nostálgica.'
    }
  ];

  /* ─── Cores de texto para o ícone da frente ─── */
  const COLOR_MAP = {
    cyan:    '#00fff7',
    green:   '#39ff14',
    magenta: '#ff00e4',
    yellow:  '#ffe600',
    orange:  '#ff8c00',
    purple:  '#bf00ff',
    red:     '#ff2020',
  };

  /* ─── Renderiza os cards ─── */
  function renderCards () {
    const grid = document.getElementById('cardsGrid');
    if (!grid) return;

    CARDS.forEach((data, index) => {
      const card = document.createElement('div');
      card.className   = 'flashcard';
      card.dataset.color = data.color;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Card ${index + 1}: ${data.question}`);
      card.setAttribute('tabindex', '0');

      const neonColor = COLOR_MAP[data.color] || '#fff';

      card.innerHTML = `
        <div class="flashcard-inner">

          <!-- FRENTE -->
          <div class="flashcard-front">
            <div class="card-number">Pergunta ${String(index + 1).padStart(2, '0')}</div>
            <div class="card-icon" style="color:${neonColor}; text-shadow: 0 0 12px ${neonColor};">${data.icon}</div>
            <p class="card-question">${data.question}</p>
            <span class="card-hint">clique para revelar</span>
          </div>

          <!-- VERSO -->
          <div class="flashcard-back">
            <div class="card-answer-label">Resposta</div>
            <div class="card-icon" style="color:${neonColor}; text-shadow: 0 0 12px ${neonColor};">✔</div>
            <p class="card-answer">${data.answer}</p>
            <span class="card-hint">clique para voltar</span>
          </div>

        </div>
      `;

      /* Flip ao clicar */
      card.addEventListener('click', () => {
        card.classList.toggle('flipped');
        /* Efeito de som visual (flash rápido) */
        flashEffect(card, neonColor);
      });

      /* Acessibilidade — flip com teclado */
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });

      /* Animação de entrada escalonada */
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

      grid.appendChild(card);

      /* Stagger de entrada */
      setTimeout(() => {
        card.style.opacity  = '1';
        card.style.transform = 'translateY(0)';
      }, 100 + index * 80);
    });
  }

  /* ─── Flash visual ao virar o card ─── */
  function flashEffect (card, color) {
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: absolute;
      inset: 0;
      border-radius: 1rem;
      background: ${color};
      opacity: 0.25;
      pointer-events: none;
      z-index: 100;
      animation: flashFade 0.35s ease forwards;
    `;

    /* Injeta keyframe se ainda não existir */
    if (!document.getElementById('flash-style')) {
      const style = document.createElement('style');
      style.id = 'flash-style';
      style.textContent = `
        @keyframes flashFade {
          0%   { opacity: 0.25; }
          100% { opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    card.style.position = 'relative';
    card.appendChild(flash);
    setTimeout(() => flash.remove(), 400);
  }

  /* ─── Inicia ─── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCards);
  } else {
    renderCards();
  }

})();
