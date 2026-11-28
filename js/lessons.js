// Conteúdo das aulas do Person English Class
// Cada item traz a frase em inglês, a tradução contextualizada e a dica de uso.

const LESSONS_DATA = [
  {
    id: 'social',
    tab: '1. Coffee & Small Talk',
    level: 'Level A2 • Everyday Fluency',
    title: 'Natural Small Talk Without Awkward Pauses',
    chunks: [
      {
        phrase: "How's your week going so far?",
        translation: "Como está indo a sua semana até agora?",
        meaning: "Natural opener (more fluent than 'How are you?')."
      },
      {
        phrase: "I've been pretty swamped lately, to be honest.",
        translation: "Para ser sincero, tenho ficado bem atolado de coisa ultimamente.",
        meaning: "Means 'I've been very busy recently.'"
      },
      {
        phrase: "That sounds like a great plan. Count me in!",
        translation: "Parece um ótimo plano. Pode contar comigo!",
        meaning: "Enthusiastic way to accept an invitation."
      }
    ],
    roleplay: {
      speaker: "Colleague at coffee break:",
      prompt: "Hey! Long time no see. How's your week going so far?",
      promptTranslation: "Ei! Quanto tempo. Como está indo a sua semana até agora?",
      options: [
        {
          text: "It's been pretty busy, to be honest, but things are finally slowing down. How about yours?",
          correct: true,
          feedback: "Spot on! You answered naturally and bounced the conversation back with 'How about yours?'."
        },
        {
          text: "My week is going fine. Yes.",
          correct: false,
          feedback: "Grammatically okay, but too abrupt—it stops the conversation dead. Try adding a detail and a follow-up question."
        },
        {
          text: "I am having many works in this week.",
          correct: false,
          feedback: "Direct translation from Portuguese ('muitos trabalhos'). In English, 'work' is uncountable—use 'I've been pretty swamped' or 'I have a lot on my plate'."
        }
      ]
    },
    recall: {
      situation: "Situation: A friend invites you to grab lunch on Friday and you want to say you're definitely joining. Use one of the chunks above:",
      keywords: ["count me in", "sounds like", "great plan"],
      sample: "That sounds like a great plan. Count me in!"
    }
  },
  {
    id: 'travel',
    tab: '2. Travel & Delays',
    level: 'Level A2+ • Survival & Logistics',
    title: 'Handling Flight Delays & Hotel Check-in Calmly',
    chunks: [
      {
        phrase: "Could you point me in the right direction?",
        translation: "Você poderia me indicar a direção certa?",
        meaning: "Polite way to ask where something is."
      },
      {
        phrase: "My flight got delayed, so I'm running behind schedule.",
        translation: "Meu voo atrasou, então estou um pouco atrasado em relação ao horário.",
        meaning: "Explaining you are late due to a delay."
      },
      {
        phrase: "Is there any chance we could get an early check-in?",
        translation: "Há alguma chance de fazermos check-in antecipado?",
        meaning: "Polite request when arriving early at a hotel."
      }
    ],
    roleplay: {
      speaker: "Hotel Receptionist:",
      prompt: "Welcome to Grand Harbor Hotel! Our standard check-in starts at 3 PM, and it's currently 11 AM.",
      promptTranslation: "Bem-vindo ao Grand Harbor Hotel! Nosso check-in padrão começa às 15h e agora são 11h.",
      options: [
        {
          text: "I understand. Is there any chance we could get an early check-in, or leave our bags here?",
          correct: true,
          feedback: "Excellent! 'Is there any chance...' is polite, natural, and offers a practical alternative."
        },
        {
          text: "I want my room now because I am tired.",
          correct: false,
          feedback: "Too direct/demanding in English. Softening requests with 'Is there any chance...' gets much better results."
        },
        {
          text: "Can I make check-in more early?",
          correct: false,
          feedback: "Avoid 'make check-in' and 'more early'. Say 'get an early check-in'."
        }
      ]
    },
    recall: {
      situation: "Situation: You are lost in an airport terminal and want to politely ask an attendant where Gate B12 is:",
      keywords: ["point me", "right direction", "could you"],
      sample: "Excuse me, could you point me in the right direction for Gate B12?"
    }
  },
  {
    id: 'workplace',
    tab: '3. Workplace & Meetings',
    level: 'Level B1/B2 • Professional English',
    title: 'Giving Clear Status Updates & Aligning Priorities',
    chunks: [
      {
        phrase: "Just to give you a quick heads-up...",
        translation: "Só para te dar um aviso rápido...",
        meaning: "Used to warn or inform someone in advance."
      },
      {
        phrase: "We're currently on track to wrap this up by Friday.",
        translation: "Estamos no ritmo certo para concluir isso até sexta-feira.",
        meaning: "Means 'We are progressing as planned to finish by Friday.'"
      },
      {
        phrase: "Let's touch base tomorrow morning to align on next steps.",
        translation: "Vamos conversar rapidinho amanhã de manhã para alinhar os próximos passos.",
        meaning: "Means 'Let's have a quick check-in tomorrow to agree on actions.'"
      }
    ],
    roleplay: {
      speaker: "Project Stakeholder on a call:",
      prompt: "How are we looking on the integration release for this week?",
      promptTranslation: "Como estamos em relação ao lançamento da integração desta semana?",
      options: [
        {
          text: "We're on track to wrap up testing today. Just a quick heads-up—we'll need final sign-off tomorrow morning.",
          correct: true,
          feedback: "Clear, executive, and natural! Using 'on track', 'wrap up', and 'heads-up' sounds completely fluent."
        },
        {
          text: "We are doing the tests and maybe finish Friday.",
          correct: false,
          feedback: "A bit vague for a stakeholder update. Use 'on track to wrap up' to sound confident and precise."
        },
        {
          text: "Let's combine tomorrow the next steps.",
          correct: false,
          feedback: "False friend! 'Combinar' in English is 'align on' or 'touch base about', not 'combine'."
        }
      ]
    },
    recall: {
      situation: "Situation: End a meeting by suggesting a quick check-in tomorrow to align on the next steps:",
      keywords: ["touch base", "align", "next steps"],
      sample: "Let's touch base tomorrow to align on the next steps."
    }
  },
  {
    id: 'opinions',
    tab: '4. Opinions & Debates',
    level: 'Level B2 • Expressing Nuance',
    title: 'Agreeing, Disagreeing Politely & Explaining Ideas',
    chunks: [
      {
        phrase: "I see where you're coming from, however...",
        translation: "Entendo o seu ponto de vista, porém...",
        meaning: "Respectful way to acknowledge a point before disagreeing."
      },
      {
        phrase: "From my perspective, the biggest trade-off is...",
        translation: "Na minha perspectiva, o maior custo-benefício/troca é...",
        meaning: "Introduces your viewpoint while weighing pros and cons."
      },
      {
        phrase: "That's a fair point—I hadn't thought of it that way.",
        translation: "É um ponto justo — eu não tinha pensado por esse lado.",
        meaning: "Natural way to concede when someone makes a good argument."
      }
    ],
    roleplay: {
      speaker: "Team Lead:",
      prompt: "I think we should launch all features at once instead of releasing in phases.",
      promptTranslation: "Acho que devemos lançar todas as funcionalidades de uma vez em vez de liberar em fases.",
      options: [
        {
          text: "I see where you're coming from, however releasing in phases reduces risk and lets us get user feedback faster.",
          correct: true,
          feedback: "Masterful B2 diplomacy! Validating first with 'I see where you're coming from' keeps the conversation collaborative."
        },
        {
          text: "No, you are wrong because that is very risky.",
          correct: false,
          feedback: "Too blunt for professional or social English. Soften disagreement with 'I see where you're coming from, however...'."
        },
        {
          text: "I agree in parts, but no.",
          correct: false,
          feedback: "Direct translation of 'concordo em partes'. Use 'That's a fair point, though...' instead."
        }
      ]
    },
    recall: {
      situation: "Situation: Someone shares an argument you hadn't considered before and you want to acknowledge it:",
      keywords: ["fair point", "hadn't thought", "thought of it"],
      sample: "That's a fair point—I hadn't thought of it that way."
    }
  }
];
