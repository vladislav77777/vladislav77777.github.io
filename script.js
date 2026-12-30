const translations = {
    "en": {
        "title": "Vladislav Grigorev | Software Engineer",
        "metaDescription": "Vladislav Grigorev, Software Engineer with 5+ years in banking and mobility. I design distributed systems and AI agents for payment investigations and incident response.",
        "roles": [
            "Multi-agent systems",
            "Retrieval and RAG",
            "LLM evaluation"
        ],
        "copyEmailSuccess": "Email copied to clipboard.",
        "copyEmailFail": "Copy failed. Please use the email link above.",
        "nav": {
            "about": "About",
            "expertise": "Expertise",
            "experience": "Experience",
            "projects": "Projects",
            "contact": "Contact",
            "cv": "Open CV"
        },
        "hero": {
            "identityRole": "Software Engineer",
            "identityContext": "Financial services · Mobility",
            "eyebrow": "AI agents · Distributed systems",
            "title": "I design AI systems for payment investigations",
            "description": "I’ve spent 5+ years building software for banking and mobility. At Maxim Technology, I led a team of 10 and designed an event-driven architecture that lets pricing, dispatch and payments scale independently.",
            "ctaPrimary": "Explore projects",
            "ctaSecondary": "GitHub",
            "fact1": "Cyprus • GMT+3",
            "fact2": "English C1 • Open to remote",
            "fact3": "Innopolis University • BSc CS"
        },
        "panel": {
            "status": "Currently at Maxim Technology",
            "note": "",
            "cardTitle": "At Maxim Technology",
            "cardItem1": "LLM agents investigate payouts and reconcile financial records.",
            "cardItem2": "A RAG assistant helps engineers diagnose incidents.",
            "cardItem3": "Regression tests check tool calls and flag unsupported claims."
        },
        "stats": {
            "years": "Years in software engineering",
            "rps": "Peak requests per second",
            "transactions": "Monthly ride transaction volume",
            "team": "People on the team I led"
        },
        "about": {
            "kicker": "About",
            "title": "How I design AI systems",
            "profileTitle": "Who makes the decision?",
            "profileText1": "For payment investigations, I decide which steps agents can take on their own and when an operator needs to step in. An agent can choose which bank record to inspect. If the amounts differ, the payment service blocks reconciliation and an operator reviews the case.",
            "profileText2": "I also build tools that help engineers investigate incidents. Before a release, I test whether agents call the right tools and can back up their conclusions with evidence.",
            "highlightsTitle": "What the demos show",
            "highlight1": "Follow a €765 payout from the wallet to a €756 bank settlement.",
            "highlight2": "Read the messages between agents and see why Java blocks reconciliation.",
            "highlight3": "Compare 24 quotes for 118 brake kits in Berlin.",
            "highlight4": "Move the deadline from five to eight days to see where the €381.60 saving comes from."
        },
        "expertise": {
            "kicker": "Expertise",
            "title": "AI engineering stack",
            "area0": "Models and inference",
            "tools0": "OpenAI API, Anthropic API, Qwen, llama.cpp",
            "area1": "Agent workflows",
            "tools1": "LangGraph, LangChain, PydanticAI, Temporal, MCP, tool calling, structured outputs",
            "area2": "Retrieval",
            "tools2": "RAG, embeddings, vector search, pgvector, Elasticsearch",
            "area3": "Evaluation and tracing",
            "tools3": "LLM evaluations, regression tests, LangSmith, Jaeger, Prometheus, Grafana",
            "area4": "APIs and services",
            "tools4": "Python, FastAPI, Pydantic, TypeScript, Java, Spring Boot, Go",
            "area5": "Data and deployment",
            "tools5": "PostgreSQL, Redis, Kafka, Docker, Kubernetes, AWS, CI/CD"
        },
        "experience": {
            "kicker": "Experience",
            "title": "Work and education",
            "maximPeriod": "Aug 2023 – Present",
            "maximRole": "Software Engineer",
            "maxim1": "Led a 10-person engineering team responsible for ride pricing, order distribution, and real-time decision-making across a global mobility platform handling 15–20k RPS and $12M+ in monthly transactions.",
            "maxim2": "Designed and implemented a distributed dynamic pricing engine incorporating real-time demand, driver availability, geospatial data, and historical ride patterns.",
            "maxim3": "Architected an event-driven platform for real-time processing of ride lifecycle events, enabling independent scaling of pricing, dispatch, and payment services.",
            "maxim4": "Introduced LLM-powered agents for payment investigations, operational incident analysis, and automated reconciliation across internal financial systems.",
            "maxim5": "Built a RAG-based internal engineering assistant integrating technical documentation, service dependencies, and historical incidents to accelerate production troubleshooting.",
            "maxim6": "Led the migration of business-critical services from a monolithic architecture to independently deployable microservices, introducing resilience patterns, distributed tracing, and automated recovery.",
            "allicaPeriod": "Feb 2021 – Jul 2023",
            "allicaRole": "Software Engineer",
            "allica1": "Built payment processing services and banking integrations handling up to 12,000 transaction requests per day.",
            "allica2": "Hardened banking API integrations against upstream failures with input validation, timeouts, retries, and circuit breakers.",
            "allica3": "Traced payment requests across distributed services using Jaeger and shared trace IDs. Used Prometheus and Grafana to investigate incidents.",
            "allica4": "Introduced Avro schemas and Schema Registry compatibility checks to catch breaking changes before deploying new versions of banking services.",
            "education": "Education",
            "eduRole": "BSc in Computer Science (Software Engineering)",
            "maxim7": "Owned technical roadmaps, architectural decisions, engineering standards, and production reliability across multiple backend services.",
            "engineering": "Platform and leadership",
            "agents": "AI systems",
            "maxim8": "Established evaluation pipelines for AI agents, including regression testing, tool-call validation, hallucination detection, and human-in-the-loop approval workflows."
        },
        "projects": {
            "kicker": "Projects",
            "title": "Selected projects",
            "demo": "Try demo ↗",
            "watch": "Watch demo",
            "architecture": "Architecture ↗",
            "chapters": "Video chapters ↗",
            "close": "Close ×",
            "trace-ledger": "Five agents trace a missing €765 payout. Watch Temporal retry a failed bank lookup and follow the €9 difference to operator review.",
            "fleet-sourcing": "Berlin needs 118 brake kits. Compare 24 quotes and see why the agents recommend a different supplier when you allow three more days.",
            "linkTracker": "Tracks source updates and sends Telegram alerts.",
            "cookainno": "Recipe assistant with recommendations and food analysis.",
            "fractal": "Multithreaded renderer focused on concurrency and performance.",
            "open": "Open project"
        },
        "contact": {
            "kicker": "Contact",
            "title": "Get in touch",
            "text": "I’m open to remote AI engineering roles focused on LLM applications, agent orchestration and backend infrastructure.",
            "cv": "Open CV",
            "copy": "Copy email"
        },
        "footer": {
            "text": "Software Engineer"
        }
    },
    "ru": {
        "title": "Vladislav Grigorev | Software Engineer",
        "metaDescription": "Владислав Григорьев, Software Engineer. Более 5 лет в банковской сфере и сервисах поездок. Проектирую распределённые системы и AI-агентов для проверки платежей и разбора инцидентов.",
        "roles": [
            "Мультиагентные системы",
            "Поиск и RAG",
            "Оценка качества LLM"
        ],
        "copyEmailSuccess": "Email скопирован.",
        "copyEmailFail": "Не удалось скопировать email. Используй ссылку выше.",
        "nav": {
            "about": "Обо мне",
            "expertise": "Стек",
            "experience": "Опыт",
            "projects": "Проекты",
            "contact": "Контакты",
            "cv": "Открыть CV"
        },
        "hero": {
            "identityRole": "Software Engineer",
            "identityContext": "Финтех · Сервисы поездок",
            "eyebrow": "AI-агенты · Распределённые системы",
            "title": "Проектирую AI‑системы для проверки платежей",
            "description": "Более пяти лет разрабатываю сервисы для банков и платформ заказа поездок. В Maxim Technology руководил командой из 10 человек. Спроектировал событийную архитектуру, чтобы независимо масштабировать расчёт цен, распределение заказов и платежи.",
            "ctaPrimary": "Смотреть проекты",
            "ctaSecondary": "GitHub",
            "fact1": "Кипр • GMT+3",
            "fact2": "Английский C1 • открыт к remote",
            "fact3": "Innopolis University • бакалавриат CS"
        },
        "panel": {
            "status": "Работаю в Maxim Technology",
            "note": "",
            "cardTitle": "В Maxim Technology",
            "cardItem1": "LLM-агенты расследуют проблемы с выплатами и сверяют записи.",
            "cardItem2": "RAG-ассистент помогает инженерам искать причины сбоев.",
            "cardItem3": "Тесты проверяют вызовы инструментов и выявляют ошибки модели."
        },
        "stats": {
            "years": "Лет в разработке",
            "rps": "Запросов в секунду на пике",
            "transactions": "Объём поездок в месяц",
            "team": "Человек в моей команде"
        },
        "about": {
            "kicker": "Обо мне",
            "title": "Как я проектирую AI-системы",
            "profileTitle": "Кто принимает решение?",
            "profileText1": "При расследовании спорных платежей я определяю, что агент может делать сам и когда нужен оператор. Например, агент выбирает, какую запись в банковской выписке проверить. Если суммы расходятся, платёжный сервис блокирует сверку и дело рассматривает оператор.",
            "profileText2": "Для инженеров я разрабатываю инструменты, которые помогают найти причины сбоев. Перед выпуском проверяю, правильно ли агенты вызывают инструменты и подтверждаются ли их выводы данными.",
            "highlightsTitle": "Что можно проверить в демо",
            "highlight1": "Проследите путь выплаты от списания 765 € до зачисления 756 €.",
            "highlight2": "Изучите сообщения агентов и узнайте, почему Java блокирует сверку.",
            "highlight3": "Сравните 24 предложения на поставку 118 комплектов тормозов в Берлин.",
            "highlight4": "Измените срок доставки с пяти до восьми дней и посмотрите, откуда берётся экономия 381,60 €."
        },
        "expertise": {
            "kicker": "Стек",
            "title": "Стек AI-инженера",
            "area0": "Модели и инференс",
            "tools0": "OpenAI API, Anthropic API, Qwen, llama.cpp",
            "area1": "Оркестрация агентов",
            "tools1": "LangGraph, LangChain, PydanticAI, Temporal, MCP, вызов инструментов, структурированные ответы",
            "area2": "Поиск и RAG",
            "tools2": "RAG, эмбеддинги, векторный поиск, pgvector, Elasticsearch",
            "area3": "Оценка и трассировка",
            "tools3": "оценка LLM, регрессионные тесты, LangSmith, Jaeger, Prometheus, Grafana",
            "area4": "API и сервисы",
            "tools4": "Python, FastAPI, Pydantic, TypeScript, Java, Spring Boot, Go",
            "area5": "Данные и инфраструктура",
            "tools5": "PostgreSQL, Redis, Kafka, Docker, Kubernetes, AWS, CI/CD"
        },
        "experience": {
            "kicker": "Опыт",
            "title": "Работа и образование",
            "maximPeriod": "Август 2023 — настоящее время",
            "maximRole": "Software Engineer",
            "maxim1": "Руководил командой из 10 человек. Мы отвечали за расчёт стоимости поездок, распределение заказов и принятие решений в реальном времени. В пике платформа обрабатывает 15–20 тыс. запросов в секунду, оборот поездок превышает $12 млн в месяц.",
            "maxim2": "Спроектировал и реализовал распределённую систему динамического ценообразования. Она учитывает текущий спрос, доступность водителей, географию и историю поездок.",
            "maxim3": "Спроектировал событийную архитектуру для обработки поездок в реальном времени. Сервисы расчёта цены, распределения заказов и платежей можно масштабировать независимо.",
            "maxim4": "Внедрил LLM-агентов для расследования проблем с выплатами, анализа инцидентов и автоматической сверки данных между финансовыми системами.",
            "maxim5": "Создал внутреннего RAG-ассистента для инженеров. При разборе сбоев он находит информацию в документации, связях между сервисами и отчётах о прошлых инцидентах.",
            "maxim6": "Руководил переносом критичных функций из монолита в микросервисы с независимым развёртыванием. Внедрил механизмы отказоустойчивости, распределённую трассировку и автоматическое восстановление.",
            "allicaPeriod": "Февраль 2021 — июль 2023",
            "allicaRole": "Software Engineer",
            "allica1": "Разрабатывал платёжные сервисы и банковские интеграции, которые обрабатывали до 12 тысяч запросов на проведение транзакций в день.",
            "allica2": "Защитил банковские интеграции от сбоев внешних API с помощью валидации, тайм-аутов, повторных запросов и автоматического отключения недоступных зависимостей.",
            "allica3": "Отслеживал путь платежа между сервисами по сквозным идентификаторам в Jaeger. Для расследования инцидентов использовал Prometheus и Grafana.",
            "allica4": "Внедрил схемы Avro и проверки совместимости в Schema Registry, чтобы выявлять несовместимые изменения до выпуска банковских сервисов.",
            "education": "Образование",
            "eduRole": "Бакалавриат по информатике (программная инженерия)",
            "maxim7": "Отвечал за технические планы, архитектурные решения, стандарты разработки и надёжность нескольких бэкенд-сервисов.",
            "engineering": "Платформа и команда",
            "agents": "AI-системы",
            "maxim8": "Настроил оценку качества AI-агентов, включая регрессионные тесты, проверку вызовов инструментов, выявление галлюцинаций и контроль решений, требующих одобрения человека."
        },
        "projects": {
            "kicker": "Проекты",
            "title": "Избранные проекты",
            "demo": "Открыть демо ↗",
            "watch": "Смотреть видео",
            "architecture": "Архитектура ↗",
            "chapters": "Главы видео ↗",
            "close": "Закрыть ×",
            "trace-ledger": "Пять агентов выясняют, куда пропали 765 €. После сбоя Temporal повторяет запрос к банку. Агенты находят расхождение в 9 € и передают дело оператору.",
            "fleet-sourcing": "Складу в Берлине нужно 118 комплектов тормозов. Сравните 24 предложения и узнайте, как изменится выбор агентов, если дать на доставку ещё три дня.",
            "linkTracker": "Отслеживает обновления и шлёт Telegram-уведомления.",
            "cookainno": "Recipe assistant с рекомендациями и food analysis.",
            "fractal": "Многопоточный рендеринг с упором на concurrency и performance.",
            "open": "Открыть проект"
        },
        "contact": {
            "kicker": "Контакты",
            "title": "Связаться со мной",
            "text": "Открыт к удалённой работе AI-инженером. Мне интересны приложения на базе LLM, оркестрация агентов и бэкенд-инфраструктура.",
            "cv": "Открыть CV",
            "copy": "Скопировать email"
        },
        "footer": {
            "text": "Software Engineer"
        }
    }
};

const metaDescription = document.querySelector('meta[name="description"]');
const i18nNodes = document.querySelectorAll('[data-i18n]');
const langButtons = document.querySelectorAll('.lang-btn');
const typedRole = document.getElementById('hero-typed-role');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
const revealItems = document.querySelectorAll('.reveal');
const statValues = document.querySelectorAll('.stat-value[data-target]');
const copyEmailButton = document.getElementById('copy-email');
const copyFeedback = document.getElementById('copy-feedback');
const currentYear = document.getElementById('current-year');
const tiltCards = document.querySelectorAll('.tilt-card');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let currentLanguage = localStorage.getItem('site-language') || 'en';
let typingRoleIndex = 0;
let typingCharIndex = 0;
let typingDeleting = false;
let typingTimeoutId;

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

function getValueByPath(source, path) {
    return path.split('.').reduce((accumulator, key) => accumulator && accumulator[key], source);
}

function applyTranslations(language) {
    const dictionary = translations[language] || translations.en;

    document.documentElement.lang = language;
    document.title = dictionary.title;

    if (metaDescription) {
        metaDescription.setAttribute('content', dictionary.metaDescription);
    }

    i18nNodes.forEach((node) => {
        const key = node.dataset.i18n;
        const value = getValueByPath(dictionary, key);

        if (typeof value === 'string') {
            node.textContent = value;
        }
    });

    if (copyFeedback) {
        copyFeedback.textContent = '';
    }

    langButtons.forEach((button) => {
        const isActive = button.dataset.lang === language;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
}

function stepTypedRoles() {
    if (!typedRole) {
        return;
    }

    const roles = translations[currentLanguage].roles;
    const currentText = roles[typingRoleIndex] || '';

    if (!typingDeleting) {
        typingCharIndex += 1;
        typedRole.textContent = currentText.slice(0, typingCharIndex);

        if (typingCharIndex >= currentText.length) {
            typingDeleting = true;
            typingTimeoutId = window.setTimeout(stepTypedRoles, 1300);
            return;
        }

        typingTimeoutId = window.setTimeout(stepTypedRoles, 68);
        return;
    }

    typingCharIndex -= 1;
    typedRole.textContent = currentText.slice(0, typingCharIndex);

    if (typingCharIndex <= 0) {
        typingDeleting = false;
        typingRoleIndex = (typingRoleIndex + 1) % roles.length;
        typingTimeoutId = window.setTimeout(stepTypedRoles, 180);
        return;
    }

    typingTimeoutId = window.setTimeout(stepTypedRoles, 34);
}

function resetTypedRoles() {
    window.clearTimeout(typingTimeoutId);
    typingRoleIndex = 0;
    typingCharIndex = 0;
    typingDeleting = false;

    if (typedRole) {
        typedRole.textContent = '';
    }

    if (!prefersReducedMotion) {
        stepTypedRoles();
    } else if (typedRole) {
        typedRole.textContent = translations[currentLanguage].roles[0];
    }
}

function setLanguage(language) {
    currentLanguage = translations[language] ? language : 'en';
    localStorage.setItem('site-language', currentLanguage);
    applyTranslations(currentLanguage);
    resetTypedRoles();
}

applyTranslations(currentLanguage);
resetTypedRoles();

langButtons.forEach((button) => {
    button.addEventListener('click', () => {
        setLanguage(button.dataset.lang);
    });
});

if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('menu-open', isOpen);
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            siteNav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('menu-open');
        });
    });
}

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, {
    threshold: 0.18
});

revealItems.forEach((item) => revealObserver.observe(item));

function animateStat(element) {
    const target = Number(element.dataset.target || 0);
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();

    function step(timestamp) {
        const progress = Math.min((timestamp - start) / duration, 1);
        const value = target * progress;
        const displayValue = target >= 10 ? String(Math.round(value)) : value.toFixed(1).replace('.0', '');
        element.textContent = `${prefix}${displayValue}${suffix}`;

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.textContent = `${prefix}${target}${suffix}`;
        }
    }

    window.requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        animateStat(entry.target);
        observer.unobserve(entry.target);
    });
}, {
    threshold: 0.75
});

if (!prefersReducedMotion) statValues.forEach((value) => statsObserver.observe(value));

const sections = Array.from(document.querySelectorAll('main section[id]'));

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        const id = entry.target.getAttribute('id');

        navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isActive);
        });
    });
}, {
    threshold: 0.45,
    rootMargin: '-15% 0px -35% 0px'
});

sections.forEach((section) => sectionObserver.observe(section));

if (!prefersReducedMotion) {
    tiltCards.forEach((card) => {
        card.addEventListener('pointermove', (event) => {
            const rect = card.getBoundingClientRect();
            const offsetX = event.clientX - rect.left;
            const offsetY = event.clientY - rect.top;
            const tiltStrength = Number(card.dataset.tilt || 10);
            const rotateY = ((offsetX / rect.width) - 0.5) * tiltStrength;
            const rotateX = (0.5 - (offsetY / rect.height)) * tiltStrength;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            card.style.setProperty('--glow-x', `${(offsetX / rect.width) * 100}%`);
            card.style.setProperty('--glow-y', `${(offsetY / rect.height) * 100}%`);
        });

        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
            card.style.removeProperty('--glow-x');
            card.style.removeProperty('--glow-y');
        });
    });
}

if (copyEmailButton && copyFeedback) {
    copyEmailButton.addEventListener('click', async () => {
        const email = copyEmailButton.dataset.email;

        try {
            await navigator.clipboard.writeText(email);
            copyFeedback.textContent = translations[currentLanguage].copyEmailSuccess;
        } catch (error) {
            copyFeedback.textContent = translations[currentLanguage].copyEmailFail;
        }
    });
}

const player = document.querySelector('.project-player');
const film = player.querySelector('video');

document.querySelectorAll('.film').forEach(link => {
    link.addEventListener('click', event => {
        if (!player.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        player.querySelector('strong').textContent = link.querySelector('img').alt;
        player.querySelector('a').href = link.href;
        film.src = new URL(link.dataset.video || 'walkthrough.mp4', link.href).href;
        player.showModal();
        film.play().catch(() => {
            // Native controls stay available if autoplay is blocked.
        });
    });
});

player.querySelector('button').addEventListener('click', () => player.close());
player.addEventListener('click', event => {
    if (event.target === player) player.close();
});
player.addEventListener('close', () => {
    film.pause();
    film.removeAttribute('src');
    film.load();
});
