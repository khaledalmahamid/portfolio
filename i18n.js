/**
 * Translations for EN/AR
 * Default: en (English)
 */

const translations = {
    en: {
        nav: { about: 'About', skills: 'Skills', services: 'Services', projects: 'Projects', experience: 'Experience', education: 'Education', tools: 'Tools', contact: 'Contact' },
        common: { name: 'Khaled Almahamid' },
        hero: {
            subtitle: 'Senior Software Engineer | Flutter Specialist',
            intro: 'I design and build scalable mobile applications, backend services, and complete digital products, with a focus on software architecture, security, performance, and maintainability.',
            tech: 'Flutter · Dart · Clean Architecture · BLoC/Cubit · REST APIs · Native Integration',
            highlight1: 'Production Mobile Apps',
            highlight2: 'Backend API Integration',
            highlight3: 'Android & iOS',
            viewProjects: 'View Projects',
            contactMe: 'Contact Me',
            downloadCV: 'Download CV'
        },
        about: {
            title: 'About Me',
            p1: 'I am a Senior Software Engineer specializing in Flutter and mobile application development, with 5 years of professional experience building and delivering applications across banking, fintech, e-commerce, ride-hailing, and enterprise platforms.',
            p2: 'My experience focuses on scalable software architecture, mobile security, performance optimization, native platform integration, and modernizing existing applications.',
            p3: 'I translate business requirements into technical solutions, coordinate development within small technical teams, and manage the software lifecycle from architecture and implementation to testing and production deployment. My backend and AI-assisted engineering experience complements my primary mobile specialization.'
        },
        skills: {
            title: 'Skills',
            mobile: 'Mobile Development',
            mobile1: 'Flutter, Dart, Bloc, Cubit, Clean Architecture, Android, iOS, Kotlin',
            backend: 'Backend Development',
            backend1: 'Node.js, NestJS, Python, FastAPI, REST APIs, PostgreSQL, Redis',
            firebase: 'Firebase & Mobile Services',
            firebase1: 'Firebase Authentication, Firestore, Realtime Database, Cloud Functions, Crashlytics, Push Notifications / FCM',
            maps: 'Maps & Real-Time',
            maps1: 'Google Maps API, Places API, Real-time Tracking, Location Services',
            payments: 'Payments & Monetization',
            payments1: 'RevenueCat, In-App Purchases, Stripe, PayPal, Apple Pay, Google Pay, Zain Cash, Orange Umniah, Dinark',
            infrastructure: 'Data & Infrastructure',
            infrastructure1: 'PostgreSQL, Redis, Docker, SQLite',
            tools: 'DevOps & CI/CD',
            tools1: 'Git, GitHub Actions, CI/CD, Fastlane, Shorebird, Docker, unit, widget & integration testing',
            tools2: 'Production deployment, performance optimization, Android SDK, iOS SDK, Xcode, Android Studio',
            ai: 'AI & AI-Assisted Development',
            ai1: 'AI-assisted coding, prompt engineering, code generation, AI-based debugging, refactoring, and development workflow acceleration'
        },
        services: {
            title: 'Services',
            lead: 'Mobile apps, new features, backend APIs, fixes, and full-stack products — practical development services for real client work.',
            mobileApp: {
                title: 'Mobile App Development',
                body: 'Flutter applications for Android & iOS — from product architecture and UI implementation to API integration, testing, and production-ready builds.'
            },
            mobileFeatures: {
                title: 'Mobile App Feature Development',
                body: 'Add new features to existing mobile applications — UI screens, API integrations, payments, maps, notifications, authentication, booking flows, and real-time functionality.'
            },
            backendApi: {
                title: 'Backend API Development',
                body: 'Build and extend REST APIs, authentication systems, databases, integrations, and backend services using modern backend technologies.'
            },
            backendFix: {
                title: 'Backend Bug Fixing & Optimization',
                body: 'Fix API and backend issues, debug existing systems, improve performance, resolve database problems, and optimize existing backend services.'
            },
            fullStack: {
                title: 'Full-Stack Application Development',
                body: 'Build complete digital products across mobile, web, backend, APIs, databases, authentication, integrations, and deployment.'
            }
        },
        projects: {
            title: 'Projects',
            lead: 'Selected work — open the store links or dive into full project details.',
            storeAndroid: 'Android',
            storeApp: 'App Store',
            viewDetails: 'View details',
            viewProject: 'View Project',
            backToProjects: '← Back to Projects',
            detailClose: 'Close',
            previewClose: 'Close preview',
            previewScreenshot: 'View full-size screenshot',
            screenshots: 'Screenshots',
            tech: 'Technologies',
            officialWebsite: 'Official website',
            brain: {
                name: 'Brainogram',
                desc: 'Full-stack AI trading platform for Gold & Silver markets — Flutter mobile, FastAPI backend, and real-time analysis pipeline.',
                l1: 'Owned end-to-end delivery of a cross-platform trading product — Flutter mobile client with Bloc/Cubit and Clean Architecture.',
                l2: 'Built the FastAPI backend with PostgreSQL and Redis — REST APIs, authentication, credit management, and trading workflows.',
                l3: 'Implemented an AI market-analysis pipeline with multiple strategies that delivers trading signals to clients in real time.',
                l4: 'Shipped with RevenueCat monetization, Firebase services, Docker containerization, and CI/CD to production VPS infrastructure.',
                tech: 'Flutter • FastAPI • PostgreSQL • Redis • AI Pipeline • RevenueCat • Firebase • Docker • CI/CD'
            },
            taxi: {
                name: 'TaxiK & TaxiK Driver Apps',
                desc: 'Ride-hailing platform with rider and driver apps — live maps, real-time tracking, and lean ~18MB builds.',
                l1: 'Engineered with Flutter using Clean Architecture and a Flutter–Native bridge (Kotlin) for advanced native features.',
                l2: 'Google Maps & Places for location search, custom animated markers, route polylines, and live location streaming.',
                l3: 'Real-time ride sync via Firebase Realtime Database / Firestore plus hardened REST API integrations.',
                l4: 'CI/CD, Crashlytics, and unit & integration testing to ship a compact production build.',
                l5: 'Smooth driver marker animation with bearing and live location streaming for real-time tracking accuracy.',
                tech: 'Flutter • Kotlin bridge • Clean Architecture • Google Maps & Places • Firebase RTDB / Firestore • REST • CI/CD • Crashlytics'
            },
            expert: {
                name: 'Experts World',
                desc: 'Marketing & service booking platform with real-time chat, video & voice calls.',
                l1: 'Built a multi-role app with real-time chat, video & voice calls via Agora.',
                l2: 'Designed scalable UI/UX for service booking, notifications, and interactions, connecting backend APIs for booking management and push notifications.',
                l3: 'Leveraged Clean Architecture for maintainable, reusable code across provider and customer flows.',
                tech: 'Flutter • Clean Architecture • Agora • REST APIs • Firebase • Push notifications'
            },
            black: {
                name: 'BLACK IRIS — Digital Vouchers & Gift Cards Platform',
                desc: 'A Seamless Digital Shopping Experience Across Web & Mobile.',
                l1: 'Built an e-commerce merchant app with wallet, product plans, and advanced filters.',
                l2: 'Launched invoice generation & printer integration with Arabic/English support for retail workflows.',
                l3: 'Trimmed app size to ~7MB and enhanced performance with reusable components.',
                tech: 'Flutter • REST • Wallet • Invoicing & printer • Localization • SQLite'
            },
            game: {
                name: 'Gamecard App',
                desc: 'Merchant app for selling digital game cards with wallet management and local payment integrations.',
                l1: 'Engineered a digital game card sales app with wallet management for merchant balances.',
                l2: 'Embedded regional payment paths: Umniah, Orange, Zain Cash, and Dinark for frictionless top-ups.',
                l3: 'Streamlined purchase journeys with robust error handling and reconciliation-friendly UX.',
                tech: 'Flutter • Wallet • Umniah • Orange • Zain Cash • Dinark • REST'
            },
            flower: {
                name: 'Elegant Flower App',
                desc: 'Full e-commerce flower marketplace with social login and multi-gateway checkout.',
                l1: 'Clean Architecture e-commerce with catalog, search, cart, and checkout tuned for floral retail.',
                l2: 'Social authentication plus multi-payment gateway integrations and REST-backed order APIs.',
                l3: 'UI/UX emphasis on discovery, seasonal promos, and reliable delivery scheduling states.',
                tech: 'Flutter • Clean Architecture • Social auth • Multi-payment • REST APIs'
            },
            nick: {
                name: 'Nickname Lab',
                desc: 'Text styling and nickname generator with Google Ads and offline SQLite storage.',
                l1: 'Creative text styles, symbols, and nickname presets with lightweight generation pipelines.',
                l2: 'Google Ads monetization across banner, interstitial, and rewarded placements.',
                l3: 'SQLite-backed offline storage with fast preference sync when connectivity returns.',
                l4: 'Compact, user-friendly build with reusable widgets and disciplined architecture.',
                tech: 'Flutter • SQLite • Google Ads'
            },
            masraf: {
                name: 'Masrafji App',
                desc: 'Personal finance app with games, rewards, vouchers, QR flows, and multi-currency tracking.',
                l1: 'Engagement layer: custom spin wheels, loyalty points, and redeemable vouchers.',
                l2: 'QR payments and external gateway integrations with OTP verification.',
                l3: 'Multi-currency expense tracking with merchant categorization.',
                tech: 'Flutter • Payment APIs • QR • Firebase'
            },
            wash: {
                name: 'WashApp & WashApper Apps',
                desc: 'On-demand laundry and delivery platform for customers, couriers, and laundry partners.',
                l1: 'Full Flutter flows for users and providers: map navigation, cart & checkout, multiple payment options, wallet, and live order tracking.',
                l2: 'Lean, reusable components and minimal dependencies to keep builds fast and app size efficient.',
                tech: 'Flutter • REST APIs • Stripe • Firebase • Maps'
            }
        },
        experience: {
            title: 'Work Experience',
            boj: {
                role: 'Senior Flutter Developer',
                company: 'Bank of Jordan',
                date: 'May 2026 – Present',
                l1: 'Leading enterprise app migration to Clean Architecture and BLoC, refactoring legacy code into a modular codebase.',
                l2: 'Designing reusable foundations, shared components, and standardized patterns across the project.',
                l3: 'Developing features, integrating REST APIs, optimizing performance, and resolving production issues.'
            },
            hrglobal: {
                role: 'Senior Flutter Developer',
                company: 'HR Global',
                date: 'Apr 2026 – Aug 2026',
                l1: 'Maintained multiple production apps built with Clean Architecture as the sole mobile developer.',
                l2: 'Fixed bugs, shipped new features, and built new mobile applications from scratch.',
                l3: 'Owned the mobile development lifecycle end-to-end for assigned products.'
            },
            recovery: {
                role: 'Flutter Developer & Team Leader',
                company: 'Recovery Jordan',
                date: 'Feb 2022 – Jan 2026',
                l1: 'Managed the full lifecycle of 8+ applications — from requirements and architecture to App Store and Google Play deployment.',
                l2: 'Collaborated with designers, backend teams, and stakeholders to deliver solutions on schedule.',
                l3: 'Cut app sizes by up to 60% and improved performance through code and asset optimization.'
            },
            freelance: {
                role: 'Flutter Developer',
                company: 'Freelance',
                date: 'Jan 2022 – Present',
                l1: 'Delivered 7+ Flutter apps across ride-hailing, fintech, and e-commerce for clients in Jordan and internationally.',
                l2: 'Built real-time tracking and financial/merchant management applications.',
                l3: 'Integrated payment gateways and third-party services.'
            }
        },
        education: {
            title: 'Education',
            degree: "Bachelor's Degree in Computer Science",
            school: 'Zarqa University',
            date: 'Sep 2018 – Feb 2022',
            honors: 'Graduated with Honors',
            langTitle: 'Languages',
            ar: 'Arabic',
            arLevel: 'Native',
            en: 'English',
            enLevel: 'Upper-Intermediate'
        },
        contact: {
            title: 'Contact',
            panelDirect: 'Direct',
            panelForm: 'Message',
            nameLabel: 'Name',
            namePlaceholder: 'Your name',
            emailLabel: 'Email',
            emailPlaceholder: 'your@email.com',
            messageLabel: 'Message',
            messagePlaceholder: 'Your message',
            send: 'Send'
        },
        tools: {
            title: 'Tools & Technologies',
            mobile: 'Mobile',
            backend: 'Backend',
            infrastructure: 'Data & Infrastructure',
            cloud: 'Cloud & Services',
            payments: 'Payments',
            mapsRealtime: 'Maps & Real-time'
        },
        themeDark: 'Dark',
        themeLight: 'Light',
        themeToggleToDark: 'Switch to dark mode',
        themeToggleToLight: 'Switch to light mode',
        a11y: { skipToMain: 'Skip to main content' },
        footer: {
            copyright: '© 2026 Khaled Almahamid',
            subtitle: 'Senior Software Engineer | Flutter Specialist — Amman, Jordan'
        }
    },
    ar: {
        nav: { about: 'نبذة', skills: 'المهارات', services: 'الخدمات', projects: 'المشاريع', experience: 'الخبرة', education: 'التعليم', tools: 'الأدوات', contact: 'تواصل' },
        common: { name: 'خالد المحاميد' },
        hero: {
            subtitle: 'مهندس برمجيات أول | متخصص Flutter',
            intro: 'أصمم وأبني تطبيقات جوال وخدمات خلفية ومنتجات رقمية متكاملة قابلة للتوسع، مع التركيز على البنية البرمجية والأمان والأداء وقابلية الصيانة.',
            tech: 'Flutter · Dart · Clean Architecture · BLoC/Cubit · REST APIs · Native Integration',
            highlight1: 'تطبيقات جوال للإنتاج',
            highlight2: 'تكامل واجهات API الخلفية',
            highlight3: 'أندرويد و iOS',
            viewProjects: 'عرض المشاريع',
            contactMe: 'تواصل معي',
            downloadCV: 'تحميل السيرة الذاتية'
        },
        about: {
            title: 'نبذة عني',
            p1: 'أنا مهندس برمجيات أول متخصص في Flutter وتطوير تطبيقات الجوال، مع 5 سنوات من الخبرة المهنية في بناء وتسليم تطبيقات في مجالات البنوك والتكنولوجيا المالية والتجارة الإلكترونية والنقل والمنصات المؤسسية.',
            p2: 'تركز خبرتي على البنية البرمجية القابلة للتوسع وأمان تطبيقات الجوال وتحسين الأداء والتكامل مع المنصات الأصلية وتحديث التطبيقات القائمة.',
            p3: 'أحوّل متطلبات العمل إلى حلول تقنية، وأنسّق التطوير ضمن فرق تقنية صغيرة، وأدير دورة حياة البرمجيات من البنية والتنفيذ إلى الاختبار والنشر الإنتاجي. وتكمل خبرتي في الخلفية وهندسة البرمجيات بمساعدة الذكاء الاصطناعي تخصصي الأساسي في تطبيقات الجوال.'
        },
        skills: {
            title: 'المهارات',
            mobile: 'تطوير الجوال',
            mobile1: 'Flutter، Dart، Bloc، Cubit، Clean Architecture، Android، iOS، Kotlin',
            backend: 'تطوير الخلفية',
            backend1: 'Node.js، NestJS، Python، FastAPI، REST APIs، PostgreSQL، Redis',
            firebase: 'Firebase وخدمات الجوال',
            firebase1: 'Firebase Authentication، Firestore، Realtime Database، Cloud Functions، Crashlytics، إشعارات الدفع / FCM',
            maps: 'الخرائط والوقت الفعلي',
            maps1: 'Google Maps API، Places API، التتبع الفوري، خدمات الموقع',
            payments: 'المدفوعات والربح',
            payments1: 'RevenueCat، مشتريات داخل التطبيق، Stripe، PayPal، Apple Pay، Google Pay، Zain Cash، Orange Umniah، Dinark',
            infrastructure: 'البيانات والبنية التحتية',
            infrastructure1: 'PostgreSQL، Redis، Docker، SQLite',
            tools: 'DevOps وCI/CD',
            tools1: 'Git، GitHub Actions، CI/CD، Fastlane، Shorebird، Docker، اختبار الوحدة والويدجت والتكامل',
            tools2: 'النشر الإنتاجي، تحسين الأداء، Android SDK، iOS SDK، Xcode، Android Studio',
            ai: 'الذكاء الاصطناعي والتطوير المدعوم به',
            ai1: 'برمجة مدعومة بالذكاء الاصطناعي، هندسة الأوامر، توليد الكود، تصحيح الأخطاء بالذكاء الاصطناعي، إعادة الهيكلة، وتسريع سير عمل التطوير'
        },
        services: {
            title: 'الخدمات',
            lead: 'تطبيقات جوال، ميزات جديدة، واجهات API خلفية، إصلاحات، ومنتجات full-stack — خدمات تطوير عملية لعملاء حقيقيين.',
            mobileApp: {
                title: 'تطوير تطبيقات الجوال',
                body: 'تطبيقات Flutter لأندرويد و iOS — من بنية المنتج وتنفيذ الواجهات إلى تكامل API والاختبار وبناء جاهز للإنتاج.'
            },
            mobileFeatures: {
                title: 'تطوير ميزات تطبيقات الجوال',
                body: 'إضافة ميزات جديدة لتطبيقات جوال قائمة — شاشات UI، تكاملات API، مدفوعات، خرائط، إشعارات، مصادقة، حجوزات، ووظائف فورية.'
            },
            backendApi: {
                title: 'تطوير واجهات API الخلفية',
                body: 'بناء وتوسيع REST APIs، أنظمة مصادقة، قواعد بيانات، تكاملات، وخدمات خلفية بتقنيات backend حديثة.'
            },
            backendFix: {
                title: 'إصلاح وتحسين الـ Backend',
                body: 'إصلاح مشاكل API والـ backend، تصحيح الأنظمة القائمة، تحسين الأداء، حل مشاكل قواعد البيانات، وتحسين الخدمات الخلفية.'
            },
            fullStack: {
                title: 'تطوير تطبيقات Full-Stack',
                body: 'بناء منتجات رقمية كاملة عبر الجوال والويب والـ backend وAPIs وقواعد البيانات والمصادقة والتكاملات والنشر.'
            }
        },
        projects: {
            title: 'المشاريع',
            lead: 'أعمال مختارة — افتح روابط المتجر أو اطلع على التفاصيل الكاملة للمشروع.',
            storeAndroid: 'أندرويد',
            storeApp: 'App Store',
            viewDetails: 'عرض التفاصيل',
            viewProject: 'عرض المشروع',
            backToProjects: '← العودة إلى المشاريع',
            detailClose: 'إغلاق',
            previewClose: 'إغلاق المعاينة',
            previewScreenshot: 'عرض لقطة الشاشة بالحجم الكامل',
            screenshots: 'لقطات الشاشة',
            tech: 'التقنيات',
            officialWebsite: 'الموقع الرسمي',
            brain: {
                name: 'Brainogram',
                desc: 'منصة تداول بالذكاء الاصطناعي متكاملة لأسواق الذهب والفضة — تطبيق Flutter، خلفية FastAPI، وخط تحليل فوري.',
                l1: 'امتلاك التسليم الشامل لمنتج تداول عبر المنصات — عميل Flutter مع Bloc/Cubit و Clean Architecture.',
                l2: 'بناء الخلفية بـ FastAPI مع PostgreSQL و Redis — REST APIs والمصادقة وإدارة الرصيد وسير عمل التداول.',
                l3: 'تنفيذ خط تحليل سوق بالذكاء الاصطناعي باستراتيجيات متعددة يقدم إشارات تداول للعملاء في الوقت الفعلي.',
                l4: 'إطلاق مع RevenueCat وخدمات Firebase وDocker وCI/CD على بنية VPS إنتاجية.',
                tech: 'Flutter • FastAPI • PostgreSQL • Redis • AI Pipeline • RevenueCat • Firebase • Docker • CI/CD'
            },
            taxi: {
                name: 'تطبيقا TaxiK و TaxiK Driver',
                desc: 'منصة نقل طلبات مع تطبيقي راكب وسائق — خرائط فورية، تتبع مباشر، وبناء إنتاجي خفيف (~18MB).',
                l1: 'هندسة بـ Flutter باستخدام Clean Architecture وجسر Flutter–Native (Kotlin) لميزات أصلية متقدمة.',
                l2: 'Google Maps و Places للبحث عن الموقع، علامات متحركة مخصصة، خطوط المسار، وبث موقع مباشر.',
                l3: 'مزامنة الرحلات الفورية عبر Firebase Realtime Database / Firestore وتكاملات REST API مُحكَمة.',
                l4: 'CI/CD وCrashlytics واختبارات الوحدة والتكامل لإصدار إنتاجي مضغوط.',
                l5: 'حركة سلسة لعلامة السائق بالاتجاه وبث موقع مباشر لدقة التتبع الفوري.',
                tech: 'Flutter • جسر Kotlin • Clean Architecture • Google Maps و Places • Firebase RTDB / Firestore • REST • CI/CD • Crashlytics'
            },
            expert: {
                name: 'Experts World',
                desc: 'منصة تسويق وحجز خدمات مع دردشة فورية ومكالمات فيديو وصوت.',
                l1: 'بناء تطبيق متعدد الأدوار مع دردشة فورية ومكالمات فيديو وصوت عبر Agora.',
                l2: 'تصميم واجهة قابلة للتوسع لحجز الخدمات والإشعارات والتفاعلات، مع ربط APIs الخلفية لإدارة الحجوزات وإشعارات الدفع.',
                l3: 'الاعتماد على Clean Architecture لكود قابل للصيانة وإعادة الاستخدام عبر تدفقات مقدمي الخدمة والعملاء.',
                tech: 'Flutter • Clean Architecture • Agora • REST APIs • Firebase • إشعارات دفع'
            },
            black: {
                name: 'تطبيق Black Iris',
                desc: 'منصة تجارة إلكترونية للتجار مع محفظة وخطط منتجات وفواتير وتكامل طابعة حرارية (~7MB).',
                l1: 'بناء تطبيق تجارة إلكترونية للتجار مع محفظة وخطط منتجات وفلاتر متقدمة.',
                l2: 'إطلاق توليد الفواتير وتكامل الطابعة بدعم عربي/إنجليزي لسير عمل البيع بالتجزئة.',
                l3: 'تقليل حجم التطبيق إلى ~7MB وتحسين الأداء بمكونات قابلة لإعادة الاستخدام.',
                tech: 'Flutter • REST • محفظة • فواتير وطابعة • توطين • SQLite'
            },
            game: {
                name: 'تطبيق Gamecard',
                desc: 'تطبيق تجار لبيع بطاقات ألعاب رقمية مع إدارة محفظة ومدفوعات محلية.',
                l1: 'هندسة تطبيق مبيعات بطاقات ألعاب رقمية مع إدارة محفظة لأرصدة التجار.',
                l2: 'مسارات دفع إقليمية: Umniah و Orange و Zain Cash و Dinark لشحن سلس.',
                l3: 'رحلات شراء مبسّطة مع معالجة أخطاء قوية وتجربة مناسبة للتسوية.',
                tech: 'Flutter • محفظة • Umniah • Orange • Zain Cash • Dinark • REST'
            },
            flower: {
                name: 'تطبيق Elegant Flower',
                desc: 'سوق زهور تجارة إلكترونية كاملة مع تسجيل اجتماعي ودفع متعدد البوابات.',
                l1: 'تجارة إلكترونية Clean Architecture مع كتالوج وبحث وسلة ودفع مناسب لتجارة الزهور.',
                l2: 'مصادقة اجتماعية وتكاملات دفع متعددة وواجهات طلب عبر REST.',
                l3: 'تركيز على الاكتشاف والعروض الموسمية وحالات جدولة التوصيل الموثوقة.',
                tech: 'Flutter • Clean Architecture • مصادقة اجتماعية • دفع متعدد • REST APIs'
            },
            nick: {
                name: 'Nickname Lab',
                desc: 'تنسيق نصوص ومولّد ألقاب مع Google Ads وتخزين SQLite دون اتصال.',
                l1: 'أنماط نصوص ورموز وقوالب ألقاب إبداعية مع مسارات توليد خفيفة.',
                l2: 'ربح عبر Google Ads: بانر، بيني، ومكافأة.',
                l3: 'تخزين دون اتصال بـ SQLite ومزامنة سريعة للتفضيلات عند عودة الاتصال.',
                l4: 'بناء مضغوط وسهل الاستخدام مع ويدجت قابلة لإعادة الاستخدام وبنية منضبطة.',
                tech: 'Flutter • SQLite • Google Ads'
            },
            masraf: {
                name: 'تطبيق مصرفجي',
                desc: 'تطبيق إدارة مالية مع ألعاب، مكافآت، قسائم، رموز QR، وعملات متعددة.',
                l1: 'ميزات تفاعل: عجلات مخصصة، نقاط ولاء، وقسائم قابلة للاسترداد.',
                l2: 'مدفوعات QR وتكامل بوابات خارجية مع التحقق بـ OTP.',
                l3: 'تتبع مصروفات بعملات متعددة مع تصنيف التجار.',
                tech: 'Flutter • واجهات دفع • QR • Firebase'
            },
            wash: {
                name: 'تطبيقا WashApp و WashApper',
                desc: 'منصة غسيل وتوصيل عند الطلب للمستخدمين والموصلين والغسالين.',
                l1: 'تدفقات Flutter كاملة للمستخدمين ومقدمي الخدمة: تنقل بالخرائط، سلة ودفع، خيارات دفع متعددة، محفظة، وتتبع طلبات مباشر.',
                l2: 'مكونات قابلة لإعادة الاستخدام واعتماديات خفيفة لسرعة البناء وكفاءة حجم التطبيق.',
                tech: 'Flutter • REST APIs • Stripe • Firebase • خرائط'
            }
        },
        experience: {
            title: 'الخبرة العملية',
            boj: {
                role: 'مطور Flutter أول',
                company: 'بنك الأردن',
                date: 'مايو 2026 – حتى الآن',
                l1: 'قيادة ترحيل تطبيق مؤسسي نحو Clean Architecture و BLoC وإعادة هيكلة الكود القديم إلى قاعدة معيارية.',
                l2: 'تصميم أسس قابلة لإعادة الاستخدام ومكونات مشتركة وأنماط موحدة عبر المشروع.',
                l3: 'تطوير الميزات وتكامل REST APIs وتحسين الأداء وحل مشاكل الإنتاج.'
            },
            hrglobal: {
                role: 'مطور Flutter أول',
                company: 'HR Global',
                date: 'أبريل 2026 – أغسطس 2026',
                l1: 'صيانة عدة تطبيقات إنتاجية مبنية على Clean Architecture كمطور جوال وحيد.',
                l2: 'إصلاح الأخطاء وشحن ميزات جديدة وبناء تطبيقات جوال جديدة من الصفر.',
                l3: 'امتلاك دورة حياة تطوير الجوال من الطرف إلى الطرف للمنتجات المسندة.'
            },
            recovery: {
                role: 'مطور Flutter وقائد فريق',
                company: 'Recovery Jordan',
                date: 'فبراير 2022 – يناير 2026',
                l1: 'إدارة دورة حياة كاملة لأكثر من 8 تطبيقات — من المتطلبات والبنية إلى نشر App Store و Google Play.',
                l2: 'التعاون مع المصممين وفرق الخلفية وأصحاب المصلحة لتسليم الحلول في الموعد.',
                l3: 'تقليل حجم التطبيقات حتى 60% وتحسين الأداء عبر تحسين الكود والأصول.'
            },
            freelance: {
                role: 'مطور Flutter',
                company: 'عمل حر',
                date: 'يناير 2022 – حتى الآن',
                l1: 'تسليم أكثر من 7 تطبيقات Flutter في النقل والتكنولوجيا المالية والتجارة الإلكترونية لعملاء في الأردن ودولياً.',
                l2: 'بناء تطبيقات تتبع فوري وإدارة مالية وتجارية.',
                l3: 'تكامل بوابات دفع وخدمات طرف ثالث.'
            }
        },
        education: {
            title: 'التعليم',
            degree: 'بكالوريوس في علوم الحاسوب',
            school: 'جامعة الزرقاء',
            date: 'سبتمبر 2018 – فبراير 2022',
            honors: 'تخرج بمرتبة الشرف',
            langTitle: 'اللغات',
            ar: 'العربية',
            arLevel: 'لغة أم',
            en: 'الإنجليزية',
            enLevel: 'فوق المتوسط'
        },
        tools: {
            title: 'الأدوات والتقنيات',
            mobile: 'الجوال',
            backend: 'الخلفية',
            infrastructure: 'البيانات والبنية التحتية',
            cloud: 'السحابة والخدمات',
            payments: 'المدفوعات',
            mapsRealtime: 'الخرائط والوقت الفعلي'
        },
        themeDark: 'داكن',
        themeLight: 'فاتح',
        themeToggleToDark: 'التبديل إلى الوضع الداكن',
        themeToggleToLight: 'التبديل إلى الوضع الفاتح',
        a11y: { skipToMain: 'تخطي إلى المحتوى الرئيسي' },
        contact: {
            title: 'تواصل',
            panelDirect: 'مباشر',
            panelForm: 'رسالة',
            nameLabel: 'الاسم',
            namePlaceholder: 'اسمك',
            emailLabel: 'البريد الإلكتروني',
            emailPlaceholder: 'your@email.com',
            messageLabel: 'الرسالة',
            messagePlaceholder: 'رسالتك',
            send: 'إرسال'
        },
        footer: {
            copyright: '© 2026 خالد المحاميد',
            subtitle: 'مهندس برمجيات أول | متخصص Flutter — عمان، الأردن'
        }
    }
};

const technicalSkills = {
    en: [
        ['Mobile Development', ['Flutter', 'Dart', 'Android', 'iOS', 'Flutter Web', 'Responsive UI']],
        ['Architecture & State Management', ['Clean Architecture', 'Feature-First Architecture', 'Dependency Injection', 'BLoC/Cubit', 'GetX', 'Reusable Components']],
        ['Data Management', ['Online/Offline Strategies', 'SQLite', 'Caching & Synchronization', 'Optimistic Updates', 'Connectivity & Error Handling']],
        ['Mobile Security', ['Google Play Integrity API', 'Certificate Pinning', 'Root/Jailbreak & Emulator Detection', 'Secure Storage', 'Code Obfuscation', 'Biometric Authentication']],
        ['Performance Engineering', ['Flutter DevTools', 'Performance Profiling', 'Pagination', 'Rendering & Asset Optimization', 'App Size Optimization', 'Isolates']],
        ['Native Integration', ['Method & Event Channels', 'Kotlin', 'Swift', 'Bluetooth & Printing', 'Background Location & Services', 'Camera & Microphone', 'Deep Linking']],
        ['Networking', ['REST APIs', 'WebSockets', 'Dio', 'Interceptors', 'Token Refresh', 'Real-Time Systems', 'Agora (Video & Voice Calling)']],
        ['Firebase & Integrations', ['Authentication', 'Firestore', 'Realtime Database', 'Cloud Functions', 'FCM', 'Crashlytics', 'Performance Monitoring', 'Google Maps', 'Places API', 'AdMob']],
        ['Payments', ['RevenueCat', 'Stripe', 'PayPal', 'Apple Pay', 'Google Pay', 'Zain Cash', 'Orange Money', 'Umniah', 'Dinarak']],
        ['Testing & Release Engineering', ['Unit, Widget & Integration Testing', 'Git/GitHub', 'CI/CD', 'Fastlane', 'Build Flavors', 'Environment Configuration', 'App Store & Google Play Deployment']],
        ['Backend & Infrastructure', ['Node.js', 'NestJS', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker']],
        ['AI-Assisted Software Engineering', ['Agentic Development', 'Context Engineering', 'Agent Skills & Rules', 'MCP Integration', 'Context & Token Optimization', 'Claude Code', 'Codex', 'Cursor']]
    ],
    ar: [
        ['تطوير تطبيقات الجوال', ['Flutter', 'Dart', 'Android', 'iOS', 'Flutter Web', 'واجهات متجاوبة']],
        ['البنية وإدارة الحالة', ['Clean Architecture', 'Feature-First Architecture', 'حقن الاعتماديات', 'BLoC/Cubit', 'GetX', 'مكونات قابلة لإعادة الاستخدام']],
        ['إدارة البيانات', ['استراتيجيات الاتصال وعدم الاتصال', 'SQLite', 'التخزين المؤقت والمزامنة', 'التحديثات المتفائلة', 'الاتصال ومعالجة الأخطاء']],
        ['أمان تطبيقات الجوال', ['Google Play Integrity API', 'Certificate Pinning', 'كشف Root/Jailbreak والمحاكيات', 'التخزين الآمن', 'إخفاء الكود', 'المصادقة الحيوية']],
        ['هندسة الأداء', ['Flutter DevTools', 'تحليل الأداء', 'Pagination', 'تحسين الرسم والأصول', 'تحسين حجم التطبيق', 'Isolates']],
        ['التكامل الأصلي', ['Method & Event Channels', 'Kotlin', 'Swift', 'Bluetooth والطباعة', 'الموقع والخدمات في الخلفية', 'الكاميرا والميكروفون', 'Deep Linking']],
        ['الشبكات', ['REST APIs', 'WebSockets', 'Dio', 'Interceptors', 'تحديث الرموز', 'الأنظمة الفورية', 'Agora للمكالمات']],
        ['Firebase والتكاملات', ['Authentication', 'Firestore', 'Realtime Database', 'Cloud Functions', 'FCM', 'Crashlytics', 'مراقبة الأداء', 'Google Maps', 'Places API', 'AdMob']],
        ['المدفوعات', ['RevenueCat', 'Stripe', 'PayPal', 'Apple Pay', 'Google Pay', 'Zain Cash', 'Orange Money', 'Umniah', 'Dinarak']],
        ['الاختبار والإصدار', ['اختبارات Unit وWidget وIntegration', 'Git/GitHub', 'CI/CD', 'Fastlane', 'Build Flavors', 'إعداد البيئات', 'النشر على المتاجر']],
        ['الخلفية والبنية التحتية', ['Node.js', 'NestJS', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker']],
        ['هندسة البرمجيات بمساعدة الذكاء الاصطناعي', ['التطوير الوكيلي', 'هندسة السياق', 'قواعد ومهارات الوكلاء', 'تكامل MCP', 'تحسين السياق والرموز', 'Claude Code', 'Codex', 'Cursor']]
    ]
};

const experienceTranslations = {
    en: {
        psut: { role: 'Flutter Development Trainer', company: 'Princess Sumaya University for Technology (PSUT) — Training Center', date: 'Dec 2026', meta: 'Amman, Jordan', l1: 'Deliver an 80-hour training program covering Flutter development, software architecture, development best practices, and AI-assisted software engineering.', l2: 'Guide trainees through hands-on exercises, practical mobile application development, and effective use of AI tools throughout the software development lifecycle.' },
        boj: { company: 'Bank of Jordan', date: 'May 2026 – Present', l1: 'Contribute to modernizing the mobile banking application using Clean Architecture, BLoC, and reusable components.', l2: 'Develop new features from scratch and enhance existing application functionality.', l3: 'Refactor legacy code and resolve bugs across Flutter and native Android and iOS implementations; implement Google Play Integrity API and native integrations using Method Channels, Kotlin, and Swift.' },
        hrglobal: { company: 'HR Global For Business Development', date: 'Apr 2026 – May 2026', l1: 'Maintained multiple production mobile applications as the sole mobile developer.', l2: 'Developed new features, resolved existing issues, and built new mobile applications from scratch.', l3: 'Managed the mobile development lifecycle for assigned products using maintainable software architecture.' },
        recovery: { role: 'Flutter Developer & IT Team Leader', l1: 'Led a small IT team, gathering client requirements and translating business needs into actionable technical specifications.', l2: 'Broke approved requirements into development tasks, coordinated task allocation across the team, and contributed directly to implementation.', l3: 'Managed the full development lifecycle of 8+ Android and iOS applications and reduced application sizes by up to 60% through code and asset optimization.' },
        freelance: { role: 'Freelance Flutter Developer', l1: 'Delivered 7+ Flutter applications across ride-hailing, fintech, e-commerce, and other business domains.', l2: 'Developed mobile applications involving real-time tracking, financial workflows, and merchant management.', l3: 'Integrated payment gateways, third-party services, and backend APIs, contributing to end-to-end product delivery where required.' }
    },
    ar: {
        psut: { role: 'مدرب تطوير Flutter', company: 'جامعة الأميرة سمية للتكنولوجيا — مركز التدريب', date: 'ديسمبر 2026', meta: 'عمان، الأردن', l1: 'تقديم برنامج تدريبي مدته 80 ساعة يغطي تطوير Flutter والبنية البرمجية وأفضل ممارسات التطوير وهندسة البرمجيات بمساعدة الذكاء الاصطناعي.', l2: 'إرشاد المتدربين خلال التمارين العملية وتطوير تطبيقات الجوال والاستخدام الفعال لأدوات الذكاء الاصطناعي في دورة حياة تطوير البرمجيات.' },
        boj: { company: 'بنك الأردن', date: 'مايو 2026 – حتى الآن', l1: 'المساهمة في تحديث تطبيق الخدمات المصرفية باستخدام Clean Architecture وBLoC والمكونات القابلة لإعادة الاستخدام.', l2: 'تطوير ميزات جديدة من الصفر وتحسين وظائف التطبيق الحالية.', l3: 'إعادة هيكلة الكود القديم وحل الأخطاء في Flutter وAndroid وiOS، وتطبيق Google Play Integrity API والتكاملات الأصلية باستخدام Method Channels وKotlin وSwift.' },
        hrglobal: { company: 'HR Global For Business Development', date: 'أبريل 2026 – مايو 2026', l1: 'صيانة عدة تطبيقات جوال إنتاجية بصفتي المطور الوحيد للجوال.', l2: 'تطوير ميزات جديدة وحل المشكلات وبناء تطبيقات جوال جديدة من الصفر.', l3: 'إدارة دورة تطوير الجوال للمنتجات المسندة باستخدام بنية برمجية قابلة للصيانة.' },
        recovery: { role: 'مطور Flutter وقائد فريق تقنية المعلومات', l1: 'قيادة فريق تقنية معلومات صغير وجمع متطلبات العملاء وتحويل احتياجات العمل إلى مواصفات تقنية قابلة للتنفيذ.', l2: 'تقسيم المتطلبات المعتمدة إلى مهام تطوير وتنسيق توزيعها ضمن الفريق والمشاركة المباشرة في التنفيذ.', l3: 'إدارة دورة تطوير أكثر من 8 تطبيقات Android وiOS وتقليل أحجام التطبيقات حتى 60% عبر تحسين الكود والأصول.' },
        freelance: { role: 'مطور Flutter مستقل', l1: 'تسليم أكثر من 7 تطبيقات Flutter في النقل والتكنولوجيا المالية والتجارة الإلكترونية ومجالات أعمال أخرى.', l2: 'تطوير تطبيقات جوال تتضمن التتبع الفوري وسير العمل المالي وإدارة التجار.', l3: 'تكامل بوابات الدفع وخدمات الطرف الثالث وواجهات الخلفية والمساهمة في تسليم المنتجات من البداية إلى النهاية عند الحاجة.' }
    }
};

translations.en.projects.bank = {
    name: 'Bank of Jordan',
    subtitle: 'Enterprise Mobile Banking Application',
    body: 'A professional contribution to the modernization of an enterprise mobile banking application. The work focused on new feature delivery, legacy code improvements, application integrity, and Flutter-to-native Android and iOS integration.',
    l1: 'Contributed to Clean Architecture, BLoC state management, and reusable application components.',
    l2: 'Developed new features and improved existing functionality without claiming ownership of the full banking product.',
    l3: 'Implemented Google Play Integrity API and native integrations using Method Channels, Kotlin, and Swift.',
    tech: 'Flutter • Dart • Clean Architecture • BLoC • Google Play Integrity API • Method Channels • Kotlin • Swift • REST APIs',
    external: 'https://bankofjordan.com/'
};
translations.ar.projects.bank = {
    name: 'بنك الأردن',
    subtitle: 'تطبيق مصرفي مؤسسي للجوال',
    body: 'مساهمة مهنية في تحديث تطبيق مصرفي مؤسسي للجوال، مع التركيز على تطوير الميزات وتحسين الكود القديم وسلامة التطبيق والتكامل بين Flutter والمنصات الأصلية Android وiOS.',
    l1: 'المساهمة في Clean Architecture وإدارة الحالة عبر BLoC والمكونات القابلة لإعادة الاستخدام.',
    l2: 'تطوير ميزات جديدة وتحسين الوظائف الحالية دون ادعاء ملكية المنتج المصرفي بالكامل.',
    l3: 'تطبيق Google Play Integrity API والتكاملات الأصلية باستخدام Method Channels وKotlin وSwift.',
    tech: 'Flutter • Dart • Clean Architecture • BLoC • Google Play Integrity API • Method Channels • Kotlin • Swift • REST APIs',
    external: 'https://bankofjordan.com/'
};
translations.en.projects.crm = {
    name: 'CRM Application',
    subtitle: 'Customer Relationship Management',
    body: 'A customer relationship management mobile application focused on reliable data access in changing network conditions. The presentation remains neutral because the official product name and confidential workflows are not public.',
    l1: 'Implemented online/offline behavior with local data handling and caching strategies.',
    l2: 'Supported synchronization and connectivity-aware error handling for dependable application behavior.',
    tech: 'Flutter • Dart • SQLite • Caching • Synchronization • Connectivity Handling • REST APIs'
};
translations.ar.projects.crm = {
    name: 'تطبيق CRM',
    subtitle: 'إدارة علاقات العملاء',
    body: 'تطبيق جوال لإدارة علاقات العملاء يركز على الوصول الموثوق للبيانات في ظروف الاتصال المتغيرة. نحافظ على الاسم المحايد لعدم توفر الاسم الرسمي وتفاصيل سير العمل السرية بشكل علني.',
    l1: 'تنفيذ سلوك Online/Offline مع التعامل المحلي مع البيانات واستراتيجيات التخزين المؤقت.',
    l2: 'دعم المزامنة ومعالجة الأخطاء المرتبطة بالاتصال لضمان موثوقية التطبيق.',
    tech: 'Flutter • Dart • SQLite • التخزين المؤقت • المزامنة • معالجة الاتصال • REST APIs'
};
