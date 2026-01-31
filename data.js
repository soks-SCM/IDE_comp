/**
 * IDE Comparison Data
 * Data model for the comparison web application
 */

const IDEData = {
    // IDE definitions with all metadata
    ides: [
        {
            id: 'intellij',
            name: 'IntelliJ + Junie',
            subtitle: '',
            philosophy: 'Корректность и Структура',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg',
            iconType: 'image',
            color: '#fe315d',
            verdict: 'Мощный инструмент для валидации бизнес-логики SQL/метрик. Требует переключения контекста при UI-прототипировании, но отличен для передачи ТЗ backend-команде',
            opusIntegration: 'Через AI Assistant (Подписка)',
            pythonSupport: 'Эталонная (PSI)',
            jinjaSupport: 'Отличная (Плагины БД)',
            uiVerification: 'Ручная',
            iterationSpeed: 'Медленная (Alt+Tab)',
            artifactExport: 'Нет',
            docGeneration: 'Docstrings',
            privacy: 'Enterprise / Local',
            cost: 'Подписка + AI Add-on',
            scores: {
                design_metrics: 10,
                design_arch: 10,
                visual: 4,
                frontend: 6,
                backend: 10,
                testing: 7,
                llm: 7,
                multiproject: 10,
                context_resume: 10,
                context_team: 8
            },
            features: [
                'Минимум ошибок в сложных SQL-запросах благодаря валидации кода',
                'Автозапуск тестов при изменениях (уверенность в стабильности)',
                'SQL-консоль рядом с кодом — проверка запросов в реальной БД',
                'Идеальная поддержка Superset Jinja-шаблонов',
                'Быстрый поиск по всему проекту с пониманием связей'
            ],
            details: {
                sections: [
                    {
                        title: '🔬 Симбиоз PSI и LLM',
                        content: 'При работе с таким сложным Python-проектом, как Superset, LLM склонны к "галлюцинациям". IntelliJ использует Program Structure Interface (PSI) для валидации предложений ИИ. Если Opus 4.5 предлагает код с несуществующим методом, IDE подсветит ошибку до компиляции.'
                    },
                    {
                        title: '🤖 Агент Junie',
                        content: 'Junie действует как автономный агент, способный запускать тесты. В контексте Superset (tox, pytest) Junie может самостоятельно запустить юнит-тест, проанализировать стектрейс, исправить код и перезапустить до получения "зелёного" статуса.'
                    },
                    {
                        title: '🗄️ Big Data Tools',
                        content: 'Плагин превращает IDE в мощный SQL-клиент. Разработчик может открыть консоль базы данных рядом с кодом Python, выполнить запрос к реальному инстансу и сразу скорректировать код драйвера.'
                    }
                ]
            }
        },
        {
            id: 'intellij-copilot',
            name: 'IntelliJ + Copilot',
            subtitle: '',
            philosophy: 'Корректность + Скорость Copilot',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg',
            iconType: 'image',
            color: '#e05d44',
            verdict: 'Быстрое автодополнение для рутинных задач. Слабее в агентном режиме, чем Junie. Подходит для доработки прототипа',
            opusIntegration: 'GitHub Copilot Chat (по подписке)',
            pythonSupport: 'Лучшая в классе (PSI)',
            jinjaSupport: 'Отличная (Плагины БД)',
            uiVerification: 'Ручная',
            iterationSpeed: 'Медленная (Alt+Tab)',
            artifactExport: 'Нет',
            docGeneration: 'Docstrings + PR',
            privacy: 'GitHub Cloud / Enterprise',
            cost: '$19/мес Copilot + IDE Sub',
            scores: {
                design_metrics: 7,
                design_arch: 9,
                visual: 4,
                frontend: 6,
                backend: 9,
                testing: 6,
                llm: 6,
                multiproject: 10,
                context_resume: 10,
                context_team: 8
            },
            features: [
                'Быстрое Tab-автодополнение от Copilot',
                'Copilot Chat с контекстом проекта',
                'GitHub интеграция (PR, Issues, Actions)',
                'Лучшая PSI валидация кода Python/Java',
                'Big Data Tools для SQL-разработки'
            ],
            details: {
                sections: [
                    {
                        title: '⚡ GitHub Copilot Speed',
                        content: 'Быстрейшее Tab-автодополнение среди всех LLM. Copilot обучен на огромном корпусе GitHub кода, поэтому хорошо предсказывает паттерны Python и SQL. Менее глубокий контекст, чем у Opus 4.5, но компенсируется скоростью.'
                    },
                    {
                        title: '💬 Copilot Chat',
                        content: 'Встроенный чат для вопросов о коде, объяснения функций, генерации документации. Интеграция с GitHub Issues и Pull Requests позволяет генерировать описания PR прямо из IDE.'
                    },
                    {
                        title: '🔗 GitHub Ecosystem',
                        content: 'Полная интеграция с GitHub: просмотр Actions, создание Issues из кода, навигация по истории коммитов. Для команд, использующих GitHub Enterprise, это сильный аргумент.'
                    }
                ]
            }
        },
        {
            id: 'antigravity',
            name: 'Google Antigravity',
            subtitle: '',
            philosophy: 'Автономия и Веб-агенты',
            icon: '🚀',
            iconType: 'emoji',
            color: '#4285f4',
            verdict: '⭐ Оптимальный выбор для Concept & Prototype: визуальная верификация в браузере, экспорт артефактов, быстрые UI-итерации',
            opusIntegration: 'Через API / Agent',
            pythonSupport: 'Хорошая (база VS Code)',
            jinjaSupport: 'Средняя (через Skills)',
            uiVerification: 'Автономный браузер',
            iterationSpeed: 'Быстрая (авто)',
            artifactExport: 'Скриншоты, видео, планы',
            docGeneration: 'walkthrough.md, PLAN.md',
            privacy: 'Google Cloud (SLA)',
            cost: 'Бесплатно (Preview)',
            scores: {
                design_metrics: 10,
                design_arch: 7,
                visual: 10,
                frontend: 9,
                backend: 7,
                testing: 10,
                llm: 9,
                multiproject: 9,
                context_resume: 10,
                context_team: 10
            },
            features: [
                'Архитектура "Миссий" с планированием задач',
                'Автономный браузер Chrome для UI верификации',
                'Артефакты: видео, скриншоты, логи тестов',
                'Skills — модульные наборы инструментов',
                'Параллельная работа нескольких агентов'
            ],
            details: {
                sections: [
                    {
                        title: '🎯 Архитектура "Миссий"',
                        content: 'Работа строится вокруг понятия "Mission". Разработчик ставит высокоуровневую задачу, агент сканирует кодовую базу и генерирует структурированный План реализации. Для Superset агент определит необходимость создания пакета в superset-frontend/plugins, регистрации в MainPreset.js.'
                    },
                    {
                        title: '🌐 Автономный браузер',
                        content: 'Главный дифференциатор для разработки Superset. Агент способен запустить dev-сервер (порт 9000), авторизоваться в системе, перейти на страницу Explore, сделать скриншот и сравнить результат с ожидаемым. Самостоятельно вносит исправления в CSS/JS.'
                    },
                    {
                        title: '📦 Навыки (Skills)',
                        content: 'Модульные наборы инструкций. Можно создать "Superset Migration Helper", который снабдит агента знаниями о структуре flask fab и специфике alembic в контексте проекта.'
                    }
                ]
            }
        },
        {
            id: 'vscode',
            name: 'VS Code + Roo Code',
            subtitle: '',
            philosophy: 'Контроль и Модульность',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
            iconType: 'image',
            color: '#007acc',
            verdict: 'Отличный контроль TCO при BYOK. Architect Mode идеален для создания структурированных планов передачи команде',
            opusIntegration: 'BYOK (API Key)',
            pythonSupport: 'Хорошая (Pylance)',
            jinjaSupport: 'Зависит от расширений',
            uiVerification: 'Ручная / Puppeteer',
            iterationSpeed: 'Средняя',
            artifactExport: 'PLAN.md',
            docGeneration: 'README, документация',
            privacy: 'Local / Direct API',
            cost: 'Оплата за токены',
            scores: {
                design_metrics: 7,
                design_arch: 8,
                visual: 7,
                frontend: 8,
                backend: 8,
                testing: 7,
                llm: 10,
                multiproject: 8,
                context_resume: 6,
                context_team: 6
            },
            features: [
                'BYOK — используйте свой API ключ Anthropic',
                'Прозрачность затрат в реальном времени',
                'Режимы Architect и Code с настройкой моделей',
                'Open-source, полностью локальное выполнение',
                'Максимальный контроль над промптами'
            ],
            details: {
                sections: [
                    {
                        title: '💰 Экономика BYOK',
                        content: 'Roo Code позволяет подключить собственный API ключ Anthropic напрямую. Вы платите ровно за то, что используете. При рефакторинге модуля Superset видно в реальном времени стоимость каждого запроса.'
                    },
                    {
                        title: '🏗️ Режимы работы',
                        content: 'Architect Mode: Opus 4.5 читает структуру проекта и создаёт PLAN.md для планирования миграций или крупных рефакторингов. Code Mode: исполнитель строго следует плану. Можно настроить разные модели для разных режимов.'
                    },
                    {
                        title: '🔒 Приватность',
                        content: 'Open-source расширение. Весь код выполняется локально. Вы точно знаете, какие данные отправляются в API. Нет телеметрии "чёрного ящика".'
                    }
                ]
            }
        },
        {
            id: 'windsurf',
            name: 'Windsurf',
            subtitle: '(Codeium)',
            philosophy: 'Поток и Контекст',
            icon: '🌊',
            iconType: 'emoji',
            color: '#06b6d4',
            verdict: 'Хорош для отладки сложных пайплайнов (Celery, ETL). Cascade понимает контекст терминала и логов',
            opusIntegration: 'Нативно (Подписка)',
            pythonSupport: 'Хорошая (база VS Code)',
            jinjaSupport: 'Хорошая (Контекст)',
            uiVerification: 'Ручная',
            iterationSpeed: 'Средняя',
            artifactExport: 'Нет',
            docGeneration: 'Docstrings',
            privacy: 'Cloud',
            cost: 'Подписка',
            scores: {
                design_metrics: 8,
                design_arch: 7,
                visual: 6,
                frontend: 8,
                backend: 9,
                testing: 8,
                llm: 9,
                multiproject: 7,
                context_resume: 7,
                context_team: 7
            },
            features: [
                'Cascade — глубокая контекстная осведомлённость',
                'Объединение редактора, терминала и истории',
                'Нативная поддержка протокола MCP',
                'Автоматическое переключение между моделями',
                'Ощущение непрерывного "потока" (Flow)'
            ],
            details: {
                sections: [
                    {
                        title: '🌊 Технология Cascade',
                        content: 'Глубокая контекстная осведомлённость, объединяющая редактор, терминал и историю действий. Агент уже "видит" терминал. При ошибке в superset db upgrade достаточно написать "Исправь это" — Cascade сопоставит вывод с изменениями в миграции.'
                    },
                    {
                        title: '🔌 Интеграция с MCP',
                        content: 'Нативная поддержка Model Context Protocol. Можно подключить MCP-сервер для PostgreSQL. При написании SQL Cascade может обратиться к схеме базы данных, проверить колонки или выполнить EXPLAIN.'
                    },
                    {
                        title: '⚡ Экономика моделей',
                        content: 'Эффективное управление выбором модели: "тяжёлая" для рассуждений, быстрая для автодополнения. Создаёт ощущение непрерывного потока без задержек.'
                    }
                ]
            }
        },
        {
            id: 'cursor',
            name: 'Cursor',
            subtitle: '',
            philosophy: 'Скорость и Предиктивность',
            icon: '🔮',
            iconType: 'emoji',
            color: '#a855f7',
            verdict: 'Быстрейшие UI-итерации благодаря Composer. Слабее в передаче контекста команде (нет экспорта артефактов)',
            opusIntegration: 'Нативно (Sub/Usage)',
            pythonSupport: 'Хорошая (база VS Code)',
            jinjaSupport: 'Средняя (Текст)',
            uiVerification: 'Ручная',
            iterationSpeed: 'Быстрая (Composer)',
            artifactExport: 'Нет',
            docGeneration: 'Docstrings',
            privacy: 'Cloud (Privacy Mode)',
            cost: '$20/мес + usage',
            scores: {
                design_metrics: 8,
                design_arch: 7,
                visual: 7,
                frontend: 9,
                backend: 8,
                testing: 6,
                llm: 8,
                multiproject: 7,
                context_resume: 8,
                context_team: 7
            },
            features: [
                'Composer (Cmd+I) — мощное многофайловое редактирование',
                'Tab — предиктивный ввод высокого качества',
                'Shadow Workspace с фоновым линтингом',
                'Параллельное применение изменений',
                'Мгновенная генерация синтаксически верного кода'
            ],
            details: {
                sections: [
                    {
                        title: '✨ Composer',
                        content: 'Для фронтенда Superset, где изменение одного пропа требует правок в десятке файлов (стили, тесты, родительские компоненты), режим Composer незаменим. С Opus 4.5 Cursor применяет изменения параллельно.'
                    },
                    {
                        title: '👻 Shadow Workspace',
                        content: 'Концепция "теневого воркспейса": линтер работает в фоне над предложенным кодом до принятия. Синтаксически верный код практически мгновенно. Однако при работе с Jinja-шаблонами возможны ложные срабатывания.'
                    },
                    {
                        title: '⚠️ Ограничения',
                        content: 'Облачно-ориентированный инструмент. Для продвинутых фич код часто должен покидать локальную машину. В корпоративных средах с требованиями DLP это может быть блокирующим фактором.'
                    }
                ]
            }
        }
    ],

    // Comparison matrix characteristics
    characteristics: [
        { id: 'philosophy', label: 'Основная философия', type: 'text' },
        { id: 'iterationSpeed', label: 'Скорость UI итерации', type: 'text' },
        { id: 'artifactExport', label: 'Экспорт артефактов', type: 'text' },
        { id: 'docGeneration', label: 'Генерация документации', type: 'text' },
        { id: 'opusIntegration', label: 'Интеграция Opus 4.5', type: 'text' },
        { id: 'uiVerification', label: 'UI Верификация', type: 'text' },
        { id: 'privacy', label: 'Приватность', type: 'text' },
        { id: 'cost', label: 'Стоимость', type: 'text' }
    ],

    // Score metrics with descriptions
    metrics: [
        {
            id: 'design_metrics',
            label: 'Проектирование Метрик',
            shortLabel: 'Metrics',
            description: 'Способность IDE помогать в проектировании KPI и бизнес-метрик: формулы расчёта, SQL-агрегации, валидация логики.',
            cpImportance: '🥇 Критично для C&P: метрики — ядро любого дашборда. Ошибка в формуле OOS% или GMROI обесценит всю презентацию бизнесу.'
        },
        {
            id: 'visual',
            label: 'Визуальное прототипирование',
            shortLabel: 'Visual',
            description: 'Скорость создания UI-компонентов и визуальная верификация результата. Наличие preview, браузерного агента, hot-reload.',
            cpImportance: '🥈 Критично для C&P: бизнес оценивает глазами. Быстрый визуальный feedback = быстрее согласование требований.'
        },
        {
            id: 'llm',
            label: 'LLM Interaction (Opus 4.5)',
            shortLabel: 'LLM',
            description: 'Качество интеграции с топовыми LLM моделями. Размер контекста, скорость ответа, возможность использования Opus 4.5.',
            cpImportance: '🥉 Важно для C&P: Opus 4.5 лучше понимает бизнес-контекст SCM и генерирует более релевантный код.'
        },
        {
            id: 'context_team',
            label: 'Контекст (Команда)',
            shortLabel: 'Team',
            description: 'Способность передать контекст работы следующему разработчику: артефакты, документация, планы реализации.',
            cpImportance: 'Важно для C&P: прототип должен быть понятен junior-разработчику, который будет его дорабатывать.'
        },
        {
            id: 'multiproject',
            label: 'Мультипроектность',
            shortLabel: 'Multi',
            description: 'Работа с несколькими связанными проектами одновременно: Superset backend, frontend, plugins.',
            cpImportance: 'Умеренно для C&P: при прототипировании редко нужно трогать все части системы сразу.'
        },
        {
            id: 'frontend',
            label: 'Frontend (HTML/CSS/JS)',
            shortLabel: 'FE',
            description: 'Поддержка современного frontend-стека: React, TypeScript, styled-components, ECharts.',
            cpImportance: 'Важно для C&P: большинство изменений в прототипе касаются UI-слоя (компоненты, стили, графики).'
        },
        {
            id: 'context_resume',
            label: 'Контекст (Завтра)',
            shortLabel: 'Resume',
            description: 'Сохранение контекста между сессиями. Возможность продолжить работу с того места, где остановились.',
            cpImportance: 'Умеренно для C&P: прототипирование часто происходит в сжатые сроки, но перерывы неизбежны.'
        },
        {
            id: 'testing',
            label: 'E2E Тестирование',
            shortLabel: 'E2E',
            description: 'Интеграция с тестовыми фреймворками, возможность запуска тестов агентом, анализ результатов.',
            cpImportance: 'Низкий приоритет для C&P: прототип редко покрывается тестами, фокус на демо, а не на качестве кода.'
        },
        {
            id: 'backend',
            label: 'Backend (SQL/Jinja/Python)',
            shortLabel: 'BE',
            description: 'Поддержка Python, валидация SQL, понимание Jinja2-шаблонов Superset, работа с ORM.',
            cpImportance: 'Низкий приоритет для C&P: backend-логика обычно дорабатывается на следующем этапе командой.'
        },
        {
            id: 'design_arch',
            label: 'Техническая Архитектура',
            shortLabel: 'Tech Arch',
            description: 'Понимание архитектуры проекта, навигация по зависимостям, рефакторинг, следование паттернам.',
            cpImportance: 'Низкий приоритет для C&P: архитектурные решения принимаются после валидации бизнес-идеи.'
        }
    ],

    // Red flags data
    redflags: [
        {
            ide: 'antigravity',
            name: 'Google Antigravity',
            icon: '🚀',
            iconType: 'emoji',
            flags: [
                { title: 'Привязка к облаку', text: 'Требует Google Cloud аккаунта. Если политика безопасности запрещает отправку кода в Google, инструмент использовать нельзя.' },
                { title: 'Обучаемость команды', text: 'Концепция Skills и Missions требует времени на освоение. Передача прототипа junior-разработчику может потребовать дополнительного обучения.' },
                { title: 'Стабильность Preview', text: 'Инструмент новый, возможны "падения" агентов при долгих сессиях.' }
            ]
        },
        {
            ide: 'intellij',
            name: 'IntelliJ IDEA (Junie)',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg',
            iconType: 'image',
            flags: [
                { title: 'Отсутствие UI-preview', text: 'Нет встроенного браузера для preview React-компонентов. Требуется ручное переключение на браузер для каждой итерации UI.' },
                { title: 'Ресурсоёмкость', text: 'Индексация больших монорепозиториев Superset может занимать 10+ ГБ ОЗУ, замедляя лэптоп во время демо.' },
                { title: 'Стоимость AI', text: 'Плагин AI Assistant требует отдельной подписки, и лимиты на топовые модели могут быть жёстче, чем при прямом API.' }
            ]
        },
        {
            ide: 'intellij-copilot',
            name: 'IntelliJ IDEA (Copilot)',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg',
            iconType: 'image',
            flags: [
                { title: 'Ограниченный контекст', text: 'Copilot имеет меньшее контекстное окно, чем Opus 4.5. На больших файлах SQL (500+ строк) качество предсказаний снижается.' },
                { title: 'Нет агентного режима', text: 'GitHub Copilot не имеет автономного агента уровня Junie или Antigravity. Только автодополнение и чат.' },
                { title: 'GitHub зависимость', text: 'Требует подписку GitHub Copilot. В air-gapped средах функциональность недоступна.' }
            ]
        },
        {
            ide: 'vscode',
            name: 'VS Code + Roo Code',
            icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
            iconType: 'image',
            flags: [
                { title: 'Цена ошибки (Cost Overrun)', text: 'При использовании Opus 4.5 в режиме автономного агента можно сжечь $50-100 за час без настроенных лимитов токенов.' },
                { title: 'Jinja Hell', text: 'Без тщательной настройки расширений редактор будет подсвечивать весь Superset SQL как синтаксическую ошибку.' }
            ]
        },
        {
            ide: 'windsurf',
            name: 'Windsurf',
            icon: '🌊',
            iconType: 'emoji',
            flags: [
                { title: 'Медленный UI-цикл', text: 'Нет встроенного браузера для preview. Каждая итерация UI требует ручного переключения на браузер и проверки результата.' },
                { title: 'Галлюцинации Jinja', text: 'Иногда Cascade пытается \"исправить\" валидный Jinja-шаблон Superset, превращая его в невалидный Python-код.' }
            ]
        },
        {
            ide: 'cursor',
            name: 'Cursor',
            icon: '🔮',
            iconType: 'emoji',
            flags: [
                { title: 'Нет экспорта артефактов', text: 'В отличие от Antigravity, Cursor не сохраняет скриншоты, видео или структурированные планы. Передача контекста команде требует ручной работы.' },
                { title: 'Индексация данных', text: 'Для codebase indexing код отправляется на сервера Cursor (если не Privacy Mode). Недопустимо для файлов с формулами или данными поставщиков.' },
                { title: 'Размытие контекста', text: 'На очень больших файлах SQL (500+ строк с CTE) модель может "забывать" начало запроса при генерации конца.' }
            ]
        }
    ],

    // Use case scenarios
    scenarios: [
        {
            id: 'A',
            title: 'Новый плагин визуализации (Frontend Heavy)',
            task: 'Адаптировать D3 Sunburst диаграмму под фирменный стиль и иерархию категорий SCM (5 уровней вложенности)',
            recommendation: 'Google Antigravity',
            why: 'Задача требует множества итераций "код → браузер → правка CSS". Агент Antigravity берёт на себя цикл визуальной отладки. Вы ставите задачу "Сделай градиент по глубине вложенности", и агент сам правит D3/CSS, проверяет в headless-браузере и рапортует об успехе.'
        },
        {
            id: 'Б',
            title: 'Оптимизация Security Manager (Backend/Logic Heavy)',
            task: 'Рефакторинг проверки прав Row Level Security (RLS) в superset/security/manager.py',
            recommendation: 'IntelliJ IDEA',
            why: 'Критически важный код. Ошибка = дыра в безопасности. Нужен мощный статический анализ IntelliJ для гарантии корректности всех наследников. Агент Junie поможет написать и прогнать жёсткие юнит-тесты на Python.'
        },
        {
            id: 'В',
            title: 'Отладка асинхронной задачи Celery (Ops/Context Heavy)',
            task: 'Задача экспорта в CSV падает с OOM Kill только на больших датасетах',
            recommendation: 'Windsurf',
            why: 'Проблема размазана между конфигом Redis, кодом Python и логами воркера. Windsurf Cascade может "всосать" логи терминала, конфиги Docker Compose и код задачи, чтобы найти утечку памяти или некорректную настройку чанков в Pandas.'
        },
        {
            id: 'Г',
            title: 'Бюджетная разработка с полным контролем',
            task: 'Соло-разработчик поддерживает форк Superset для клиента',
            recommendation: 'VS Code + Roo Code',
            why: 'Использование Opus 4.5 только для сложных архитектурных вопросов (Architect Mode) и переключение на дешёвые модели для бойлерплейта позволяет получить мощь топового ИИ, не разоряясь на подписках и сохраняя полный контроль над данными.'
        },
        {
            id: 'Д',
            title: '⭐ Прототип дашборда для демо бизнесу (Prototype Heavy)',
            task: 'Создать рабочий MVP дашборда с 5 KPI за 2 дня для презентации руководству',
            recommendation: 'Google Antigravity',
            why: 'Браузерный агент позволяет видеть результат без настройки webpack. Артефакты (скриншоты, видео) готовы для вставки в презентацию. Передача контекста через PLAN.md и walkthrough.md.'
        },
        {
            id: 'Е',
            title: 'Передача прототипа команде разработки (Handoff Heavy)',
            task: 'Упаковать рабочий прототип с документацией для junior-разработчиков',
            recommendation: 'Google Antigravity / VS Code + Roo',
            why: 'Оба инструмента создают структурированные планы реализации. Antigravity — walkthrough.md с видео и скриншотами, Roo — PLAN.md с архитектурными решениями. Junior-разработчик получает чёткое ТЗ, а не сырой код.'
        }
    ],

    // Sources
    sources: [
        { num: 1, title: 'Getting Started with Google Antigravity', url: 'https://codelabs.developers.google.com/getting-started-google-antigravity' },
        { num: 2, title: 'Build with Google Antigravity, our new agentic development platform', url: 'https://developers.googleblog.com/build-with-google-antigravity-our-new-agentic-development-platform/' },
        { num: 3, title: 'Setting up a Development Environment - Apache Superset', url: 'https://superset.apache.org/docs/contributing/development/' },
        { num: 4, title: 'Welcome | Superset - Apache Software Foundation', url: 'https://superset.apache.org/' },
        { num: 5, title: 'Claude (language model) - Wikipedia', url: 'https://en.wikipedia.org/wiki/Claude_(language_model)' },
        { num: 6, title: 'Introducing Claude Opus 4.5 - Anthropic', url: 'https://www.anthropic.com/news/claude-opus-4-5' },
        { num: 7, title: 'Creating Your First Dashboard - Apache Superset', url: 'https://superset.apache.org/docs/using-superset/creating-your-first-dashboard/' },
        { num: 8, title: 'Intro To Jinja Templating in Apache Superset - Preset.io', url: 'https://preset.io/blog/intro-jinja-templating-apache-superset/' },
        { num: 9, title: 'SQL Templating - Apache Superset', url: 'https://superset.apache.org/docs/configuration/sql-templating/' },
        { num: 10, title: 'Introducing Claude Opus 4.5 (Video)', url: 'https://www.youtube.com/watch?v=56kq0VTkU4k' },
        { num: 11, title: 'Claude Opus 4.5 vs GPT-5.2 Codex: Best AI for Coding 2026', url: 'https://vertu.com/lifestyle/claude-opus-4-5-vs-gpt-5-2-codex-head-to-head-coding-benchmark-comparison/' },
        { num: 12, title: 'Apache Superset - GitHub', url: 'https://github.com/apache/superset' },
        { num: 13, title: 'Anthropic Claude API Pricing 2026', url: 'https://www.metacto.com/blogs/anthropic-api-pricing-a-full-breakdown-of-costs-and-integration' },
        { num: 14, title: 'Tutorial: Getting Started with Google Antigravity', url: 'https://medium.com/google-cloud/tutorial-getting-started-with-google-antigravity-b5cc74c103c2' },
        { num: 15, title: 'Google Antigravity: AI-First Development - KDnuggets', url: 'https://www.kdnuggets.com/google-antigravity-ai-first-development-with-this-new-ide' },
        { num: 16, title: 'Google Anti-Gravity IDE: The Agent-First Coding Revolution', url: 'https://juliangoldie.com/google-anti-gravity-ide/' },
        { num: 17, title: 'Hacking Google Antigravity: From Agent IDE to Intelligent Web Analyzer', url: 'https://medium.com/@stephane.giron/hacking-googles-antigravity-from-agent-ide-to-intelligent-web-analyzer-65fccba9573d' },
        { num: 18, title: 'Authoring Google Antigravity Skills', url: 'https://codelabs.developers.google.com/getting-started-with-antigravity-skills' },
        { num: 19, title: 'GitHub - rominirani/antigravity-skills', url: 'https://github.com/rominirani/antigravity-skills' },
        { num: 20, title: 'Antigravity: Account Setup & Login Issues - Google AI Forum', url: 'https://discuss.ai.google.dev/t/resolved-antigravity-account-setup-login-model-disappear-error' },
        { num: 21, title: 'Junie, the AI coding agent by JetBrains (Plugin)', url: 'https://plugins.jetbrains.com/plugin/26104-junie-the-ai-coding-agent-by-jetbrains' },
        { num: 22, title: 'Junie, the AI coding agent by JetBrains (Website)', url: 'https://www.jetbrains.com/junie/' },
        { num: 23, title: 'How Junie Uses TeamCity to Evaluate Coding Agents', url: 'https://www.jetbrains.com/company/customers/experience/junie/' },
        { num: 24, title: 'Meet Junie, Your Coding Agent by JetBrains', url: 'https://blog.jetbrains.com/junie/2025/01/meet-junie-your-coding-agent-by-jetbrains/' },
        { num: 25, title: 'Big Data Tools | IntelliJ IDEA Documentation', url: 'https://www.jetbrains.com/help/idea/big-data-tools-connections.html' },
        { num: 26, title: 'Big Data Tools - IntelliJ IDEs Plugin', url: 'https://plugins.jetbrains.com/plugin/12494-big-data-tools' },
        { num: 27, title: 'Configure Big Data Tools environment', url: 'https://www.jetbrains.com/help/idea/big-data-tools-configuration.html' },
        { num: 28, title: 'Introducing Claude Agent in JetBrains IDEs', url: 'https://blog.jetbrains.com/ai/2025/09/introducing-claude-agent-in-jetbrains-ides/' },
        { num: 29, title: 'Claude Opus 4.5 in Visual Studio, JetBrains IDEs, Xcode, Eclipse', url: 'https://github.blog/changelog/2025-12-03-claude-opus-4-5-is-now-available/' },
        { num: 30, title: 'Trae vs. Cursor: 2025 Deep Dive into AI Coding Revolution', url: 'https://skywork.ai/skypage/en/Trae-vs.-Cursor-My-2025-Deep-Dive' },
        { num: 31, title: 'How Does Trae, the 100% Free AI IDE, Compare to Cursor?', url: 'https://www.builder.io/blog/cursor-vs-trae' },
        { num: 32, title: 'Trae vs Cursor vs Windsurf: I Tested All 3! (Video)', url: 'https://www.youtube.com/watch?v=m9MXGnJ0gsw' },
        { num: 33, title: 'Windsurf Cascade System Prompts (Leaked)', url: 'https://github.com/jujumilk3/leaked-system-prompts/blob/main/codeium-windsurf-cascade' },
        { num: 34, title: 'Privacy Policy | TRAE', url: 'https://www.trae.ai/privacy-policy' },
        { num: 35, title: 'Why I chose Cursor over Windsurf & Trae AI - Reddit', url: 'https://www.reddit.com/r/cursor/comments/1jwqj0q/why_i_chose_cursor_over_windsurf_trae_ai/' },
        { num: 36, title: 'Windsurf - The best AI for Coding', url: 'https://windsurf.com/' },
        { num: 37, title: 'Windsurf AI Agentic Code Editor - DataCamp', url: 'https://www.datacamp.com/tutorial/windsurf-ai-agentic-code-editor' },
        { num: 38, title: 'AI Coding Agents: Experience with Windsurf', url: 'https://medium.com/@abhinavsingh.ab9/ai-coding-agents-experience-with-windsurf' },
        { num: 39, title: 'Building a new app schema database using Windsurf and GPT-5', url: 'https://www.thatjeffsmith.com/archive/2025/08/building-a-new-app-schema-database-using-windsurf-and-gpt-5/' },
        { num: 40, title: 'Roo Code is AMAZING - AI VSCode Extension (Video)', url: 'https://www.youtube.com/watch?v=r5T3h0BOiWw' },
        { num: 41, title: 'Roo Code - GitHub', url: 'https://github.com/RooCodeInc/Roo-Code' },
        { num: 42, title: 'Roo Code: A Guide With 7 Practical Examples - DataCamp', url: 'https://www.datacamp.com/tutorial/roo-code' },
        { num: 43, title: 'Cline vs. Windsurf vs. PearAI vs. Cursor: 2025 Comparison', url: 'https://medium.com/@pahwar/cline-vs-windsurf-vs-pearai-vs-cursor-2025' },
        { num: 44, title: 'What is Trae IDE?', url: 'https://traeide.com/docs/what-is-trae-ide' },
        { num: 45, title: 'Unveiling Trae: ByteDance AI IDE and Its Data Collection', url: 'https://blog.unit221b.com/unveiling-trae-bytedances-ai-ide' },
        { num: 46, title: 'Espionage purportedly facilitated by ByteDance AI coding tool', url: 'https://www.scworld.com/brief/espionage-purportedly-facilitated-by-bytedance-ai-coding-tool' },
        { num: 47, title: 'Trae Telemetry Research - GitHub', url: 'https://github.com/segmentationf4u1t/trae_telemetry_research' }
    ]
};

// Helper function to calculate total score
function calculateTotalScore(scores) {
    const values = Object.values(scores);
    return values.reduce((sum, val) => sum + val, 0);
}

// Helper function to get max possible score
function getMaxScore() {
    return IDEData.metrics.length * 10;
}

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = IDEData;
}
