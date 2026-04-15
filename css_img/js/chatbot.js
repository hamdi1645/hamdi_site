/* =============================================
   TOGGLE CARDS (sections expandables)
   ============================================= */
function toggleCard(element) {
    element.classList.toggle('active');
}

/* =============================================
   CHATBOT CLASSIQUE — questions prédéfinies
   ============================================= */
const QA = [
    { q: "Qui est Hamdi ?", a: "Je suis Hamdi Ahmed, étudiant passionné par le développement web et la programmation, basé à Djibouti." },
    { q: "Quels services proposez-vous ?", a: "Je propose deux services principaux : la création de sites web vitrines modernes et responsive, ainsi que la programmation en C et automatisation de tâches." },
    { q: "Savez-vous créer des sites web ?", a: "Oui ! Je conçois des sites optimisés, adaptatifs sur mobile (responsive design) et modernes visuellement en HTML, CSS et JavaScript." },
    { q: "Faites-vous de la programmation C ?", a: "Absolument. Je développe des programmes en langage C, ma spécialité système." },
    { q: "Quelles sont vos réalisations ?", a: "J'ai réalisé plusieurs projets web dont ce portfolio, des projets scolaires, et je continue à apprendre et construire de nouvelles choses." },
    { q: "Quels langages maîtrisez-vous ?", a: "Je maîtrise HTML (70%), CSS (60%), C (programmation système), avec des bases en PHP (10%) et de solides compétences en mathématiques (90%) et physique (70%)." },
    { q: "Comment vous contacter ?", a: "Vous pouvez me joindre par téléphone au +253 77 62 73 02 ou par email à hamdiahmed1645@gmail.com." },
    { q: "Quels sont vos horaires de disponibilité ?", a: "Je suis disponible pour vos projets et réponds aux emails dans les meilleurs délais." },
    { q: "Acceptez-vous les projets freelance ?", a: "Oui, je suis disponible pour des projets freelance ! Contactez-moi par email ou téléphone pour discuter de vos besoins." },
    { q: "Êtes-vous disponible pour un stage ?", a: "En tant qu'étudiant (BAC+2), je suis ouvert aux opportunités de stage. N'hésitez pas à me contacter à hamdiahmed1645@gmail.com." }
];

const bubble   = document.getElementById('chat-bubble');
const chatbox  = document.getElementById('chatbox');
const messages = document.getElementById('messages');
const panel    = document.getElementById('questions-panel');
const closeBtn = document.getElementById('chat-close');
const badge    = document.getElementById('chat-badge');

let isOpen = false, usedSet = new Set(), initiated = false;

function addMessage(text, type) {
    const d = document.createElement('div');
    d.className = 'msg ' + type;
    if (type === 'bot') d.innerHTML = text; else d.textContent = text;
    messages.appendChild(d);
    messages.scrollTop = messages.scrollHeight;
}

function buildButtons() {
    const label = document.getElementById('questions-label');
    panel.innerHTML = '';
    panel.appendChild(label);
    QA.forEach(function(item, i) {
        const btn = document.createElement('button');
        btn.className = 'q-btn' + (usedSet.has(i) ? ' used' : '');
        btn.textContent = item.q;
        btn.onclick = function() {
            usedSet.add(i);
            addMessage(item.q, 'user');
            setTimeout(function() { addMessage(item.a, 'bot'); }, 420);
            buildButtons();
        };
        panel.appendChild(btn);
    });
}

bubble.addEventListener('click', function() {
    isOpen = !isOpen;
    chatbox.style.display = isOpen ? 'flex' : 'none';
    badge.style.display = isOpen ? 'none' : 'flex';
    if (isOpen && !initiated) { buildButtons(); initiated = true; }
    if (isOpen && aiOpen) { closeAI(); }
});

closeBtn.addEventListener('click', function() {
    isOpen = false;
    chatbox.style.display = 'none';
    badge.style.display = 'flex';
});

/* =============================================
   CHATBOT IA — Réponses intelligentes locales
   (sans API, fonctionne sans connexion)
   ============================================= */

const AI_RESPONSES = [
    {
        tags: ["qui", "hamdi", "toi", "tu es", "presente", "profil", "c est qui", "vous etes"],
        replies: [
            "Je suis l'assistant de <strong>Hamdi Ahmed</strong>, étudiant passionné par le développement web et la programmation, basé à Djibouti. Il maîtrise HTML, CSS, JavaScript et C. Disponible pour des projets freelance et des stages ! 🚀",
            "<strong>Hamdi Ahmed</strong> est un étudiant (BAC+2) basé à Djibouti, passionné par le code et les sciences. Il propose des services de création web. Contactez-le à hamdiahmed1645@gmail.com."
        ]
    },
    {
        tags: ["service", "faire", "propose", "offre", "travail", "aide", "developpement"],
        replies: [
            "Hamdi propose :<br>🌐 <strong>Création de sites web</strong> — modernes, responsive<br>💻 <strong>Programmation C</strong> — développement système<br>📐 <strong>Mathématiques & Physique</strong> — niveau ingénierie",
            "Besoin d'un site web ou d'un développeur ? Hamdi peut vous aider ! Contactez-le au +253 77 62 73 02 !"
        ]
    },
    {
        tags: ["site", "web", "vitrine", "html", "css", "responsive", "frontend"],
        replies: [
            "Hamdi conçoit des <strong>sites web modernes</strong> en HTML, CSS et JavaScript. Ses sites sont responsive (mobile/tablette). Écrivez-lui à hamdiahmed1645@gmail.com ! 🌐",
            "Pour la création de site web, Hamdi maîtrise HTML, CSS, JavaScript. Il réalise des interfaces <strong>responsive</strong> et des animations fluides. Appelez le +253 77 62 73 02."
        ]
    },
    {
        tags: ["c", "programmation", "systeme", "langage", "code", "cpp"],
        replies: [
            "Hamdi est <strong>programmeur C</strong> avec des compétences en développement système. Il programme proprement et efficacement. Contactez-le à hamdiahmed1645@gmail.com ! ⚙️",
            "En langage C, Hamdi développe des programmes système solides. Écrivez-lui à hamdiahmed1645@gmail.com. 💻"
        ]
    },
    {
        tags: ["realisation", "projet", "portfolio", "scolaire", "school"],
        replies: [
            "Réalisations de Hamdi :<br>🎮 <strong>Projet scolaire</strong> — HTML5/CSS/JS<br>🏆 <strong>Coupe sportive</strong> gagnée<br>💼 <strong>Portfolio web</strong> avec chatbot IA",
            "Parmi ses projets : des projets scolaires, ce portfolio et diverses créations web. 🏆"
        ]
    },
    {
        tags: ["langage", "technologie", "maitrise", "competence", "connais", "stack"],
        replies: [
            "Hamdi maîtrise :<br>🌐 <strong>Web :</strong> HTML (70%), CSS (60%), JavaScript<br>💻 <strong>Système :</strong> C<br>🔢 <strong>Sciences :</strong> Mathématiques (90%), Physique (70%) 📚",
            "Stack de Hamdi : <strong>HTML, CSS, JavaScript</strong> pour le web — <strong>C</strong> pour la programmation système — <strong>Mathématiques & Physique</strong> pour l'ingénierie."
        ]
    },
    {
        tags: ["contact", "joindre", "email", "mail", "telephone", "appel", "message", "ecrire"],
        replies: [
            "Contactez Hamdi :<br>📧 <strong>Email :</strong> hamdiahmed1645@gmail.com<br>📞 <strong>Téléphone :</strong> +253 77 62 73 02<br>📍 Djibouti, Cité Hodan 📬",
            "Pour contacter Hamdi : <strong>hamdiahmed1645@gmail.com</strong> ou au <strong>+253 77 62 73 02</strong>. 😊"
        ]
    },
    {
        tags: ["freelance", "prix", "tarif", "devis", "cout", "combien"],
        replies: [
            "Hamdi est ouvert aux projets <strong>freelance</strong> ! Contactez-le pour un devis personnalisé à hamdiahmed1645@gmail.com. 💼",
            "Pour les tarifs, contactez Hamdi à <strong>hamdiahmed1645@gmail.com</strong> ou au +253 77 62 73 02 pour un devis adapté à votre projet. ⚡"
        ]
    },
    {
        tags: ["stage", "alternance", "embauche", "recrutement", "emploi"],
        replies: [
            "Hamdi est <strong>ouvert aux opportunités de stage</strong> (BAC+2). Écrivez-lui à hamdiahmed1645@gmail.com avec les détails de votre proposition ! 🎓",
            "Pour un stage, contactez Hamdi à hamdiahmed1645@gmail.com ou au +253 77 62 73 02 ! 🚀"
        ]
    },
    {
        tags: ["djibouti", "localisation", "pays", "ville", "ou", "habite", "vit"],
        replies: [
            "Hamdi est basé à <strong>Djibouti</strong>, Cité Hodan 📍. Il peut travailler sur des projets locaux et à distance ! 🌍",
            "Hamdi travaille depuis <strong>Djibouti</strong>. Disponible pour des projets locaux et en ligne ! 📍"
        ]
    },
    {
        tags: ["bonjour", "salut", "hello", "bonsoir", "hi", "hey", "coucou", "salam", "allo"],
        replies: [
            "Bonjour ! 👋 Je suis l'assistant IA de <strong>Hamdi Ahmed</strong>. Posez-moi vos questions sur son profil, ses services ou ses réalisations ! 😊",
            "Salut ! 🤖 Bienvenue sur le portfolio de <strong>Hamdi</strong>. Comment puis-je vous aider ?"
        ]
    },
    {
        tags: ["merci", "super", "parfait", "cool", "genial", "bravo", "excellent", "top", "ok"],
        replies: [
            "Avec plaisir ! 😊 Si vous avez d'autres questions, n'hésitez pas. Contactez Hamdi à hamdiahmed1645@gmail.com !",
            "Merci ! 🙏 Pour collaborer avec Hamdi, écrivez à hamdiahmed1645@gmail.com ou appelez le +253 77 62 73 02 !"
        ]
    },
    {
        tags: ["disponible", "horaire", "quand", "planning"],
        replies: [
            "Hamdi est <strong>disponible</strong> pour vos projets. Réponse aux emails dans les meilleurs délais. Pour urgent : +253 77 62 73 02 ! 📅",
            "Contactez Hamdi : hamdiahmed1645@gmail.com ou +253 77 62 73 02. ⏰"
        ]
    },
    {
        tags: ["math", "physique", "science", "etude", "ecole", "bac"],
        replies: [
            "Hamdi a de très solides bases en <strong>mathématiques (90%)</strong> et en <strong>physique (70%)</strong>. Il est actuellement au niveau <strong>BAC+2</strong> en ingénierie. 📐",
            "Passionné par les sciences, Hamdi excelle en mathématiques et physique. Son parcours en ingénierie lui donne une approche rigoureuse et analytique. 🔬"
        ]
    },
    {
        tags: ["sport", "foot", "football", "natation", "echecs", "chess", "hobby", "loisir"],
        replies: [
            "En dehors du code, Hamdi est passionné de <strong>football ⚽</strong>, de <strong>natation 🏊</strong> et des <strong>échecs ♟️</strong>. Il aime aussi lire et explorer de nouveaux sujets scientifiques ! 📚",
            "Hamdi est actif ! Football, natation et échecs sont ses activités favorites. Il croit qu'un esprit sain dans un corps sain est la clé de la réussite. 💪"
        ]
    }
];

const AI_DEFAULT_REPLIES = [
    "Je suis spécialisé sur le portfolio de <strong>Hamdi</strong>. Demandez-moi ses services, réalisations, compétences ou comment le contacter ! 😊",
    "Je n'ai pas compris. Essayez par exemple : <em>\"Quels services propose Hamdi ?\"</em> ou <em>\"Comment le contacter ?\"</em> 🤔",
    "Pour cette question, contactez directement Hamdi à <strong>hamdiahmed1645@gmail.com</strong> ou au +253 77 62 73 02 ! 📬"
];

function findAIResponse(text) {
    const lower = text.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/['']/g, " ");

    let bestMatch = null;
    let bestScore = 0;

    for (let i = 0; i < AI_RESPONSES.length; i++) {
        const category = AI_RESPONSES[i];
        let score = 0;
        for (let j = 0; j < category.tags.length; j++) {
            const tag = category.tags[j].normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (lower.includes(tag)) score++;
        }
        if (score > bestScore) {
            bestScore = score;
            bestMatch = category;
        }
    }

    if (bestMatch && bestScore > 0) {
        const replies = bestMatch.replies;
        return replies[Math.floor(Math.random() * replies.length)];
    }

    return AI_DEFAULT_REPLIES[Math.floor(Math.random() * AI_DEFAULT_REPLIES.length)];
}

/* ---- Gestion ouverture/fermeture chatbot IA ---- */
let aiOpen = false;
let aiInitiated = false;

function closeAI() {
    aiOpen = false;
    document.getElementById('ai-chatbox').style.display = 'none';
    document.getElementById('ai-badge').style.display = 'flex';
}

function openAI() {
    aiOpen = true;
    document.getElementById('ai-chatbox').style.display = 'flex';
    document.getElementById('ai-badge').style.display = 'none';
    if (!aiInitiated) {
        aiInitiated = true;
        addAIMessage('bot', 'Bonjour ! 👋 Je suis l\'assistant <strong style="color:#00e1ff;">IA</strong> de Hamdi. Posez-moi n\'importe quelle question sur son profil, ses services ou ses réalisations !');
    }
    if (isOpen) {
        isOpen = false;
        chatbox.style.display = 'none';
        badge.style.display = 'flex';
    }
    setTimeout(function() { document.getElementById('ai-input').focus(); }, 100);
}

document.getElementById('ai-bubble').addEventListener('click', function() {
    if (aiOpen) { closeAI(); } else { openAI(); }
});

document.getElementById('ai-close').addEventListener('click', closeAI);

function addAIMessage(type, html) {
    const aiMessages = document.getElementById('ai-messages');
    const d = document.createElement('div');
    d.className = 'msg ' + type;
    d.innerHTML = html;
    aiMessages.appendChild(d);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

function showTyping() {
    const aiMessages = document.getElementById('ai-messages');
    const t = document.createElement('div');
    t.className = 'msg bot';
    t.id = 'ai-typing';
    t.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    aiMessages.appendChild(t);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

function removeTyping() {
    const t = document.getElementById('ai-typing');
    if (t) t.remove();
}

async function sendAIMessage() {
    const input = document.getElementById('ai-input');
    const sendBtn = document.getElementById('ai-send-btn');
    const userText = input.value.trim();
    if (!userText) return;

    input.value = '';
    input.disabled = true;
    sendBtn.disabled = true;

    addAIMessage('user', userText);
    showTyping();

    const delay = 600 + Math.random() * 700;
    await new Promise(function(resolve) { setTimeout(resolve, delay); });

    removeTyping();
    const reply = findAIResponse(userText);
    addAIMessage('bot', reply);

    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
}

document.getElementById('ai-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAIMessage(); }
});

document.getElementById('ai-send-btn').addEventListener('click', sendAIMessage);

/* =============================================
   ANIMATIONS — scroll reveal + ripple + hover 3D
   ============================================= */
(function() {
    const style = document.createElement('style');
    style.textContent = [
        '.reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.34,1.2,0.64,1); }',
        '.reveal.visible { opacity: 1; transform: translateY(0); }',
        '.ripple-effect { position: absolute; border-radius: 50%; background: rgba(255,255,255,0.25); transform: scale(0); animation: rippleAnim 0.55s ease-out forwards; pointer-events: none; }',
        '@keyframes rippleAnim { to { transform: scale(4); opacity: 0; } }',
        '#cursor-glow { position: fixed; pointer-events: none; z-index: 9990; width: 300px; height: 300px; border-radius: 50%; background: radial-gradient(circle, rgba(0,225,255,0.06) 0%, transparent 70%); transform: translate(-50%, -50%); transition: opacity 0.3s; }'
    ].join('');
    document.head.appendChild(style);

    // Cursor glow
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    document.body.appendChild(glow);
    document.addEventListener('mousemove', function(e) {
        glow.style.left = e.clientX + 'px';
        glow.style.top  = e.clientY + 'px';
    });

    // Scroll Reveal
    const targets = document.querySelectorAll('.item.expandable, .card, .contact-info-card');
    targets.forEach(function(el, i) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.06) + 's';
    });

    const obs = new IntersectionObserver(function(entries) {
        entries.forEach(function(e) {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function(el) { obs.observe(el); });

    // Ripple sur boutons
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('a[style*="background:"], .submit-btn');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const r = document.createElement('span');
        r.className = 'ripple-effect';
        const size = Math.max(rect.width, rect.height);
        r.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (e.clientX - rect.left - size/2) + 'px;top:' + (e.clientY - rect.top - size/2) + 'px;';
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(r);
        setTimeout(function() { r.remove(); }, 600);
    });

    // Tilt 3D sur les cards
    document.querySelectorAll('.card').forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width  - 0.5;
            const y = (e.clientY - rect.top)  / rect.height - 0.5;
            card.style.transform = 'translateY(-3px) perspective(600px) rotateX(' + (-y * 4) + 'deg) rotateY(' + (x * 4) + 'deg)';
        });
        card.addEventListener('mouseleave', function() {
            card.style.transform = '';
        });
    });

})();
