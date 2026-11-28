// Conteúdo das aulas do Person English Class alinhado ao currículo CEFR (A2 -> B2)

const LESSONS_DATA = [
  {
    id: 'a2-01-routine',
    code: 'A2-01',
    cefr: 'A2',
    tab: 'A2-01 • Routine & Small Talk',
    level: 'A2 • Present Simple & Frequency',
    title: 'Talking About Daily Routine & Catching Up Naturally',
    twist: 'Twist: Your colleague suddenly asks if you can swap tomorrow morning’s shift.',
    brTrap: 'Watch out for "I have 30 years" or "I make exercise". In English: "I\'m 30" and "I work out / exercise".',
    chunks: [
      {
        phrase: "How's your week going so far?",
        translation: "Como está indo a sua semana até agora?",
        meaning: "Natural conversation opener for daily check-ins."
      },
      {
        phrase: "I usually kick off my day around six.",
        translation: "Eu costumo começar o meu dia por volta das seis.",
        meaning: "Good chunk for routine + frequency without sounding robotic."
      },
      {
        phrase: "I've been pretty swamped lately, to be honest.",
        translation: "Para ser sincero, tenho ficado bem atolado de coisa ultimamente.",
        meaning: "Expresses a busy workload naturally."
      }
    ],
    roleplay: {
      speaker: "Colleague (with a last-minute twist):",
      prompt: "Hey! How's your week going so far? Also, could we swap tomorrow morning's slot?",
      promptTranslation: "Ei! Como está indo a sua semana até agora? Aliás, daria para trocarmos o horário de amanhã de manhã?",
      options: [
        {
          text: "Pretty busy, to be honest, but I usually start early. Let me check my schedule and get back to you.",
          correct: true,
          feedback: "Great response! You answered the opener, handled the twist calmly, and gave a natural next step."
        },
        {
          text: "I have many works and I am doing exercise now.",
          correct: false,
          feedback: "Two common Brazilian traps: 'work' is uncountable (not 'many works') and we say 'exercising / working out', not 'doing exercise'."
        },
        {
          text: "My week is good. Tomorrow no.",
          correct: false,
          feedback: "Too telegraphic for A2+. Try a complete short sentence like 'I'm tied up tomorrow morning, sorry.'"
        }
      ]
    },
    recall: {
      situation: "Task (A2-01): Say what time you usually start your day and add that you're pretty busy this week:",
      keywords: ["usually", "start", "swamped", "busy", "day"],
      sample: "I usually kick off my day early, and I've been pretty swamped this week."
    }
  },
  {
    id: 'b1-02-work',
    code: 'B1-02',
    cefr: 'B1',
    tab: 'B1-02 • Work & Milestones',
    level: 'B1 • Present Perfect vs. Past Simple',
    title: 'Sharing Work Progress, Milestones & Delays',
    twist: 'Twist: A dependency on another team is holding up one deliverable.',
    brTrap: 'Avoid saying "Let\'s combine tomorrow" for aligning plans. Use "Let\'s touch base / align on next steps".',
    chunks: [
      {
        phrase: "We're currently on track to wrap this up by Friday.",
        translation: "Estamos no ritmo certo para concluir isso até sexta-feira.",
        meaning: "Used to report steady progress toward a deadline."
      },
      {
        phrase: "Just to give you a quick heads-up...",
        translation: "Só para te dar um aviso rápido...",
        meaning: "Flags an upcoming detail or potential blocker early."
      },
      {
        phrase: "Let's touch base tomorrow to align on next steps.",
        translation: "Vamos conversar rapidinho amanhã para alinhar os próximos passos.",
        meaning: "Sets up a brief alignment check-in."
      }
    ],
    roleplay: {
      speaker: "Stakeholder (with a blocker twist):",
      prompt: "Are we still on track for Friday? Another team said their part isn't ready yet.",
      promptTranslation: "Ainda estamos no prazo de sexta? Outro time disse que a parte deles ainda não está pronta.",
      options: [
        {
          text: "Thanks for the heads-up. We've finished our core build, and we'll touch base tomorrow to align on the impact.",
          correct: true,
          feedback: "Strong B1 control! You used Present Perfect for a completed milestone and 'touch base / align' naturally."
        },
        {
          text: "Yesterday we finish the code, but maybe Friday no.",
          correct: false,
          feedback: "Watch past tense ('finished') and avoid 'Friday no'. Use 'We might need to adjust the Friday target'."
        },
        {
          text: "We are making progress since two weeks ago.",
          correct: false,
          feedback: "In English, use 'for two weeks' (duration) or 'since two weeks ago' with past/present perfect care—'We've been making progress for two weeks' sounds natural."
        }
      ]
    },
    recall: {
      situation: "Task (B1-02): Give a quick heads-up that you're on track to finish this week and suggest aligning tomorrow:",
      keywords: ["heads-up", "on track", "touch base", "align"],
      sample: "Just a quick heads-up: we're on track to wrap this up, and we can touch base tomorrow to align."
    }
  },
  {
    id: 'b1-08-travel',
    code: 'B1-08',
    cefr: 'B1',
    tab: 'B1-08 • Travel & Problems',
    level: 'B1 • Polite Requests & Phrasal Verbs',
    title: 'Solving Travel Snags & Unexpected Changes',
    twist: 'Twist: Your connection is delayed and you need to adjust your arrival.',
    brTrap: 'Don\'t say "I lost the hour" or "I made a reservation in hotel". Say "I missed my connection" or "I booked a room".',
    chunks: [
      {
        phrase: "My flight got delayed, so I'm running behind schedule.",
        translation: "Meu voo atrasou, então estou atrasado em relação ao horário previsto.",
        meaning: "Explains a schedule slip clearly and calmly."
      },
      {
        phrase: "Could you point me in the right direction?",
        translation: "Você poderia me indicar a direção certa?",
        meaning: "Polite request for directions or guidance."
      },
      {
        phrase: "Is there any chance we could sort this out today?",
        translation: "Há alguma chance de resolvermos isso hoje?",
        meaning: "'Sort out' is a high-frequency B1 phrasal verb for fixing/arranging things."
      }
    ],
    roleplay: {
      speaker: "Service Desk Agent (with a twist):",
      prompt: "Your connecting flight was pushed back two hours. Do you still need the same transfer?",
      promptTranslation: "Seu voo de conexão foi adiado em duas horas. Você ainda precisa do mesmo translado?",
      options: [
        {
          text: "I'm running behind schedule now, so is there any chance we could sort out a later pickup?",
          correct: true,
          feedback: "Very natural! Combining 'running behind schedule' with 'sort out' fits B1 problem-solving smoothly."
        },
        {
          text: "I lost the time of the car.",
          correct: false,
          feedback: "Literal Portuguese transfer ('perdi a hora'). Say 'I'm running late' or 'I missed the earlier pickup'."
        },
        {
          text: "You can help me with problem?",
          correct: false,
          feedback: "Missing article and inversion: say 'Could you help me with a quick issue?'"
        }
      ]
    },
    recall: {
      situation: "Task (B1-08): Tell someone you're running behind schedule and ask if you can sort out a later time:",
      keywords: ["running behind", "sort out", "chance"],
      sample: "I'm running behind schedule—is there any chance we could sort out a later time?"
    }
  },
  {
    id: 'b2-07-meetings',
    code: 'B2-07',
    cefr: 'B2',
    tab: 'B2-07 • Meetings & Trade-offs',
    level: 'B2 • Interrupting, Clarifying & Hedging',
    title: 'Navigating Trade-offs & Aligning Decisions in Meetings',
    twist: 'Twist: Someone pushes for a rushed scope increase right before launch.',
    brTrap: 'Avoid sounding aggressive when disagreeing ("You are wrong"). Frame trade-offs with hedging and nuance.',
    chunks: [
      {
        phrase: "I see where you're coming from, however...",
        translation: "Entendo de onde vem o seu ponto, porém...",
        meaning: "Acknowledges a perspective before introducing a counter-point."
      },
      {
        phrase: "From my perspective, the biggest trade-off is...",
        translation: "Na minha perspectiva, o maior custo-benefício/troca é...",
        meaning: "Frames decisions around competing priorities or risks."
      },
      {
        phrase: "To recap what we just agreed on...",
        translation: "Para recapitular o que acabamos de combinar...",
        meaning: "Useful meeting marker to clarify and lock in decisions."
      }
    ],
    roleplay: {
      speaker: "Senior Colleague (with a scope twist):",
      prompt: "Let's squeeze two extra metrics into this release—it won't take long, will it?",
      promptTranslation: "Vamos encaixar duas métricas extras nesta entrega — não vai demorar muito, vai?",
      options: [
        {
          text: "I see where you're coming from, however adding scope now creates a trade-off with stability. Let's recap our main goal first.",
          correct: true,
          feedback: "Sharp B2 phrasing! You validated the idea, named the trade-off, and steered back to alignment."
        },
        {
          text: "No, this is impossible and a bad idea.",
          correct: false,
          feedback: "Too blunt for collaborative B2 meetings. Use hedging and explain the trade-off instead."
        },
        {
          text: "I agree in part, maybe we do.",
          correct: false,
          feedback: "Sounds hesitant rather than analytical. Be specific about why or when it makes sense."
        }
      ]
    },
    recall: {
      situation: "Task (B2-07): Acknowledge another view, point out a trade-off, and recap the next step:",
      keywords: ["trade-off", "recap", "see where", "perspective"],
      sample: "I see where you're coming from, however the biggest trade-off is timeline risk. To recap, we'll keep the core scope."
    }
  }
];
