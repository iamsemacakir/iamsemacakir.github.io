// --- 0. LAZY THIRD-PARTY SCRIPTS ---
const EXTERNAL_SCRIPTS = {
    sweetalert: 'https://cdn.jsdelivr.net/npm/sweetalert2@11'
};

// "Drop a line" form → Gmail, via Web3Forms (https://web3forms.com, free).
// The access key is created for semacakir.business@gmail.com and only ever delivers to that inbox,
// so it is safe to keep in public code. Manage it at https://app.web3forms.com.
const CONTACT_FORM = {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: 'a6119887-d559-4e8c-ba42-0dabc2085fda',
    timeoutMs: 15000
};

const loadedScriptPromises = new Map();

// --- 1. DATA (Translations & Projects) ---
const translations = {
    nav_about: { en: "About", bg: "За мен", tr: "Hakkımda" },
    nav_journey: { en: "Experience", bg: "Опит", tr: "Deneyim" },
    nav_projects: { en: "Projects", bg: "Проекти", tr: "Projeler" },
    nav_contact: { en: "Contact", bg: "Контакти", tr: "İletişim" },
    mob_home: { en: "Home", bg: "Начало", tr: "Ana Sayfa" },
    mob_about: { en: "About", bg: "За мен", tr: "Hakkımda" },
    mob_journey: { en: "Experience", bg: "Опит", tr: "Deneyim" },
    mob_projects: { en: "Projects", bg: "Проекти", tr: "Projeler" },
    mob_contact: { en: "Contact", bg: "Контакти", tr: "İletişim" },
    hero_subtitle: {
        en: "Thoughtful code for real people.",
        bg: "Първо мисля. После създавам.",
        tr: "Önce düşünürüm. Sonra inşa ederim."
    },
    hero_badge_desc: {
        en: "Full-stack developer with a soft spot for clean flows and useful details.",
        bg: "Софтуерен инженер с фокус върху full-stack разработка и мащабируеми системи.",
        tr: "Full-stack geliştirme ve ölçeklenebilir sistemlere odaklanan bir Yazılım Mühendisiyim."
    },
    hero_term_whoami: {
        en: "Master's student and developer with 3+ years of hands-on coding.",
        bg: "Магистър по софтуерно инженерство и разработчик с над 3 години опит в програмирането.",
        tr: "3 yılı aşkın kodlama deneyimine sahip, yüksek lisans öğrencisi ve yazılım geliştiricisiyim."
    },
    hero_sticky: {
        en: "I like building things that make complicated ideas easier to use.",
        bg: "Винаги създавам, уча и споделям знания. Отворена съм за нови възможности! 💡",
        tr: "Sürekli üretiyor, öğreniyor ve bilgi paylaşıyorum. Yeni fırsatlara açığım! 💡"
    },
    hero_mini_note: {
        en: "Small details matter.",
        bg: "Малките детайли имат значение.",
        tr: "Küçük detaylar önemlidir."
    },
    hero_polaroid: { en: "graduation day 🎓", bg: "денят на дипломирането 🎓", tr: "mezuniyet günü 🎓" },
    about_title: { en: "A bit about me", bg: "Коя съм аз?", tr: "Ben Kimim?" },
    about_p1: {
        en: "I'm Sema, a software engineer and Master's student at the University of Ruse 'Angel Kanchev'. I like turning rough ideas into calm, useful interfaces and systems that people can actually enjoy using.",
        bg: "Аз съм отдаден софтуерен инженер и в момента продължавам обучението си в магистърска програма по софтуерно инженерство в Русенския университет „Ангел Кънчев“, с фокус върху full-stack разработка.",
        tr: "Şu anda Rusçuk Üniversitesi \"Angel Kanchev\"'de yüksek lisans eğitimime devam eden, full-stack geliştirmeye odaklanan bir Yazılım Mühendisiyim."
    },
    about_p2: {
        en: "My favorite work is where logic, design, and everyday usefulness meet.",
        bg: "Опитът ми включва изграждане на мащабируеми системи в сферата на изкуствения интелект, електронната търговия и социалните платформи.",
        tr: "Deneyimim; yapay zeka, e-ticaret ve sosyal platformlar için ölçeklenebilir sistemler geliştirmeyi kapsıyor."
    },
    about_p3: {
        en: "I care about code that other people can understand. Teaching math and programming keeps me close to the basics, and building projects keeps me curious about how small choices make a product feel easier, faster, and kinder to use.",
        bg: "Залагам на чистата архитектура, непрекъснатото учене и споделянето на знания чрез преподаване. Най-добре се развивам в среда, в която доброто инженерство върви ръка за ръка с практичното решаване на проблеми.",
        tr: "Temiz mimariye, sürekli öğrenmeye ve öğretmenlik yoluyla bilgi paylaşmaya önem veriyorum. Güçlü mühendisliğin pratik problem çözme ile birleştiği ortamlarda en iyi şekilde çalışırım."
    },
    lang_title: { en: "Languages I Speak", bg: "Езици, които владея", tr: "Konuştuğum Diller" },
    lang_bg: { en: "Bulgarian", bg: "Български", tr: "Bulgarca" },
    lang_native1: { en: "Native", bg: "Майчин", tr: "Anadil" },
    lang_tr: { en: "Turkish", bg: "Турски", tr: "Türkçe" },
    lang_native2: { en: "Native", bg: "Майчин", tr: "Anadil" },
    lang_en: { en: "English", bg: "Английски", tr: "İngilizce" },
    lang_de: { en: "German", bg: "Немски", tr: "Almanca" },
    journey_title: { en: "The Journey", bg: "Пътят", tr: "Yolculuk" },
    journey_subtitle: { en: "Experience & Education", bg: "Опит и образование", tr: "Deneyim ve Eğitim" },
    intern_role: { en: "Java Backend Intern", bg: "Java Backend стажант", tr: "Java Backend Stajyeri" },
    intern_date: { en: "Dec 2026 - Present", bg: "Декември 2026 - до момента", tr: "Aralık 2026 - Günümüz" },
    intern_li1: {
        en: "Build and extend REST APIs and backend services with Java and Spring Boot.",
        bg: "Разработвам и надграждам REST API и backend услуги с Java и Spring Boot.",
        tr: "Java ve Spring Boot ile REST API'ler ve backend servisleri geliştiriyorum."
    },
    intern_li2: {
        en: "Work on authentication, role-based access control and PostgreSQL schemas.",
        bg: "Работя по автентикация, контрол на достъпа според ролите и PostgreSQL схеми.",
        tr: "Kimlik doğrulama, rol tabanlı erişim kontrolü ve PostgreSQL şemaları üzerinde çalışıyorum."
    },
    intern_li3: {
        en: "Write unit and integration tests and take part in code reviews.",
        bg: "Пиша модулни и интеграционни тестове и участвам в прегледи на кода.",
        tr: "Birim ve entegrasyon testleri yazıyor, kod incelemelerine katılıyorum."
    },
    exp_role: { en: "Math & Programming Teacher", bg: "Учител по математика и програмиране", tr: "Matematik ve Programlama Öğretmeni" },
    exp_date: { en: "Jan 2026 - Present", bg: "Януари 2026 - до момента", tr: "Ocak 2026 - Günümüz" },
    exp_li1: {
        en: "Teach programming languages (C++, C#, JavaScript, Python) and mathematics to students of different ages.",
        bg: "Преподавам езици за програмиране (C++, C#, JavaScript, Python) и математика на ученици от различни възрасти.",
        tr: "Farklı yaş gruplarındaki öğrencilere programlama dilleri (C++, C#, JavaScript, Python) ve matematik öğretiyorum."
    },
    exp_li2: {
        en: "Prepare structured learning materials that support analytical thinking and problem-solving.",
        bg: "Подготвям структурирани учебни материали, които подпомагат аналитичното мислене и решаването на проблеми.",
        tr: "Analitik düşünmeyi ve problem çözmeyi destekleyen yapılandırılmış eğitim materyalleri hazırlıyorum."
    },
    exp_li3: {
        en: "Adjust teaching methods to make technical topics easier to understand at different levels.",
        bg: "Адаптирам методите си на преподаване, за да направя техническите теми по-лесни за усвояване на различни нива.",
        tr: "Teknik konuların farklı seviyelerde daha kolay anlaşılması için öğretim yöntemlerimi uyarlıyorum."
    },
    edu_master: { en: "Master's Degree in Software Engineering", bg: "Магистър по софтуерно инженерство", tr: "Yazılım Mühendisliği Yüksek Lisansı" },
    edu_uni1: { en: "University of Ruse \"Angel Kanchev\"", bg: "Русенски университет „Ангел Кънчев“", tr: "Rusçuk Üniversitesi \"Angel Kanchev\"" },
    edu_loc1: { en: "Ruse, Bulgaria", bg: "Русе, България", tr: "Rusçuk, Bulgaristan" },
    edu_bachelor: { en: "Bachelor's Degree in Software Engineering", bg: "Бакалавър по софтуерно инженерство", tr: "Yazılım Mühendisliği Lisansı" },
    edu_uni2: { en: "University of Ruse \"Angel Kanchev\"", bg: "Русенски университет „Ангел Кънчев“", tr: "Rusçuk Üniversitesi \"Angel Kanchev\"" },
    edu_loc2: { en: "Ruse, Bulgaria", bg: "Русе, България", tr: "Rusçuk, Bulgaristan" },
    edu_highschool: { en: "Software and Hardware Sciences", bg: "Софтуерни и хардуерни науки", tr: "Yazılım ve Donanım Bilimleri" },
    edu_hs_name: { en: "Hristo Botev Secondary School", bg: "СУ „Христо Ботев“", tr: "Hristo Botev Lisesi" },
    edu_loc3: { en: "Ruse, Bulgaria", bg: "Русе, България", tr: "Rusçuk, Bulgaristan" },
    skills_title: { en: "Tech Toolkit", bg: "Технологичен стек", tr: "Teknoloji Araç Seti" },
    proj_subtitle: { en: "Portfolio", bg: "Портфолио", tr: "Portföy" },
    proj_title: { en: "Recent Projects", bg: "Последни проекти", tr: "Son Projeler" },
    cert_title: { en: "Certifications", bg: "Сертификати", tr: "Sertifikalar" },
    cert_subtitle: { en: "Click to flip. Drag to move.", bg: "Кликнете, за да обърнете. Плъзнете, за да преместите.", tr: "Çevirmek için tıkla. Taşımak için sürükle." },
    contact_title: { en: "Drop a line...", bg: "Свържете се с мен...", tr: "Bir mesaj bırakın..." },
    contact_name_label: { en: "Name", bg: "Име", tr: "İsim" },
    contact_email_label: { en: "Email", bg: "Имейл", tr: "E-posta" },
    contact_msg_label: { en: "What's on your mind?", bg: "Какво искате да споделите?", tr: "Aklınızda ne var?" },
    contact_send: { en: "Send", bg: "Изпрати", tr: "Gönder" },
    contact_info_email: { en: "Email", bg: "Имейл", tr: "E-posta" },
    contact_info_loc: { en: "Location", bg: "Местоположение", tr: "Konum" },
    modal_main_view: { en: "Main View (Click to expand)", bg: "Основен изглед (кликнете, за да уголемите)", tr: "Ana Görünüm (Büyütmek için tıkla)" },
    modal_gallery: { en: "Gallery", bg: "Галерия", tr: "Galeri" },
    modal_workflow_title: { en: "Features / Workflow", bg: "Функции / Работен процес", tr: "Özellikler / İş Akışı" },
    modal_btn: { en: "View Repository", bg: "Вижте хранилището", tr: "Depoyu Görüntüle" },
    modal_private: { en: "Private Repository", bg: "Частно хранилище", tr: "Özel Depo" },
    modal_live_btn: { en: "Live Demo", bg: "Вижте сайта", tr: "Canlı Demo" },
    modal_more: { en: "more", bg: "още", tr: "daha" },
    alert_success_title: { en: "Message Sent!", bg: "Изпратено!", tr: "Gönderildi!" },
    alert_success_msg: { en: "Thank you for contacting me. I will get back to you soon.", bg: "Благодаря, че се свързахте с мен. Ще ви отговоря скоро.", tr: "İletişime geçtiğiniz için teşekkürler. Size yakında dönüş yapacağım." },
    alert_error_title: { en: "Oops!", bg: "Опа!", tr: "Hay aksi!" },
    alert_error_msg: {
        en: "Your message couldn't be sent. Please try again in a moment, or email me directly at semacakir.business@gmail.com.",
        bg: "Съобщението не беше изпратено. Опитайте отново след малко или ми пишете директно на semacakir.business@gmail.com.",
        tr: "Mesajınız gönderilemedi. Lütfen biraz sonra tekrar deneyin ya da doğrudan semacakir.business@gmail.com adresine yazın."
    },
    contact_sending: { en: "Sending...", bg: "Изпращане...", tr: "Gönderiliyor..." },
    contact_status_sending: { en: "Sending your message...", bg: "Съобщението се изпраща...", tr: "Mesajınız gönderiliyor..." },
    contact_status_sent: {
        en: "Message sent! Thank you, I'll get back to you soon.",
        bg: "Съобщението е изпратено! Благодаря, ще ви отговоря скоро.",
        tr: "Mesaj gönderildi! Teşekkürler, yakında size dönüş yapacağım."
    }
};

// Hydra has a large gallery. Each row is [file in images/hydra, EN, BG, TR, isDesignMockup];
// mockups are screens designed for the next iteration and are labelled as such in their caption.
const DESIGN_MOCKUP_LABEL = { en: " — design mockup", bg: " – проектен макет", tr: " — tasarım maketi" };

function hydraShots(rows) {
    return rows.map(([file, en, bg, tr, isMockup]) => ({
        src: `images/hydra/${file}.webp`,
        caption: isMockup
            ? { en: en + DESIGN_MOCKUP_LABEL.en, bg: bg + DESIGN_MOCKUP_LABEL.bg, tr: tr + DESIGN_MOCKUP_LABEL.tr }
            : { en, bg, tr }
    }));
}

const projectsData = {
    autoflow: {
        title: "AutoFlow",
        tags: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "PostgreSQL", "Clean Architecture", "DDD", "React", "TypeScript"],
        desc: {
            en: "AutoFlow is a management system for independent car workshops: customers and their vehicles, work orders from estimate to completion, and bays with appointments on a 15-minute grid. The backend is an ASP.NET Core API on PostgreSQL, built with Clean Architecture and domain-driven design. Every rule lives in the domain model, from VIN validation and odometer readings that never go backwards to double-booking checks that PostgreSQL also enforces with exclusion constraints. Errors come back as RFC 9457 problem responses with stable codes, and 17 architecture decision records explain the choices. <br><br> The live demo is the first cut of the React and TypeScript client. It runs a TypeScript port of the backend rules in the browser, so every screen can be tried without a server, and a log docked at the bottom shows each API request and answer, refusals included.",
            bg: "AutoFlow е система за управление на независими автосервизи: клиенти и техните автомобили, работни поръчки от офертата до приключването и ремонтни боксове с часове за посещение в мрежа от по 15 минути. Бекендът е ASP.NET Core API с PostgreSQL, изграден по Clean Architecture и domain-driven design. Всяко правило живее в модела на домейна – от проверката на VIN и показанията на километража, които никога не намаляват, до забраната за двойни записи, която PostgreSQL налага и сам чрез exclusion constraints. Грешките се връщат като отговори по RFC 9457 със стабилни кодове, а 17 записа за архитектурни решения (ADR) обясняват изборите. <br><br> Демото на живо е първата версия на клиента с React и TypeScript. То изпълнява в браузъра TypeScript версия на правилата на бекенда, така че всеки екран може да се пробва без сървър, а дневник в долната част показва всяка заявка към API и отговора ѝ, включително отказите.",
            tr: "AutoFlow, bağımsız oto servisleri için bir yönetim sistemidir: müşteriler ve araçları, tekliften tamamlanmaya kadar iş emirleri ve 15 dakikalık bir ızgarada randevularıyla servis bölmeleri. Backend, Clean Architecture ve domain-driven design ile geliştirilmiş, PostgreSQL üzerinde çalışan bir ASP.NET Core API'sidir. Her kural domain modelinde yaşar: VIN doğrulamasından asla geriye gitmeyen kilometre okumalarına ve PostgreSQL'in exclusion constraint'lerle de uyguladığı çift rezervasyon kontrollerine kadar. Hatalar kararlı kodlarla RFC 9457 problem yanıtları olarak döner; 17 mimari karar kaydı (ADR) seçimleri açıklar. <br><br> Canlı demo, React ve TypeScript istemcisinin ilk sürümüdür. Backend kurallarının TypeScript'e aktarılmış hâlini tarayıcıda çalıştırır; böylece her ekran sunucu olmadan denenebilir. Altta sabitlenmiş bir günlük, reddedilenler dahil her API isteğini ve yanıtını gösterir."
        },
        workflow: {
            en: [
                "Customers and vehicles: search where every word must match, VIN validation, normalized plates, odometer readings that never go backwards, and transfers that keep a car's service history.",
                "Work orders from estimate to completion: labour and parts lines with exact decimal totals; approval records the agreed total, so work added later shows as a deviation.",
                "Bays and appointments on a 15-minute grid: no double booking per bay or per vehicle, checked in the domain and enforced by PostgreSQL exclusion constraints; check-in opens the work order in the same transaction.",
                "A day schedule in the workshop's IANA time zone, so a day has its real length across daylight-saving changes.",
                "RFC 9457 problem responses with stable error codes, and 415 tests across domain, application, persistence (Testcontainers) and HTTP.",
                "Interactive demo: drag-and-drop scheduling, light and dark themes, and an API log that marks which endpoints already exist."
            ],
            bg: [
                "Клиенти и автомобили: търсене, при което всяка дума трябва да съвпадне, проверка на VIN, нормализирани регистрационни номера, километраж, който никога не намалява, и прехвърляне, при което сервизната история остава с колата.",
                "Работни поръчки от офертата до приключването: редове за труд и части с точни десетични суми; одобрението записва договорената сума, така че добавената по-късно работа се вижда като отклонение.",
                "Боксове и часове в мрежа от 15 минути: без двойни записи за един бокс или един автомобил – проверени в домейна и наложени от exclusion constraints в PostgreSQL; приемането на автомобила открива работната поръчка в същата транзакция.",
                "Дневен график в часовата зона (IANA) на сервиза, така че денят има реалната си дължина и при смяна на лятното часово време.",
                "Отговори по RFC 9457 със стабилни кодове за грешки и 415 теста за домейна, приложния слой, базата данни (Testcontainers) и HTTP.",
                "Интерактивно демо: планиране с плъзгане, светла и тъмна тема и API дневник, който показва кои крайни точки вече съществуват."
            ],
            tr: [
                "Müşteriler ve araçlar: her kelimenin eşleşmesi gereken arama, VIN doğrulama, normalleştirilmiş plakalar, asla geriye gitmeyen kilometre okumaları ve aracın servis geçmişini koruyan devirler.",
                "Tekliften tamamlanmaya iş emirleri: kesin ondalık toplamlarla işçilik ve parça kalemleri; onay, kabul edilen toplamı kaydeder, böylece sonradan eklenen iş sapma olarak görünür.",
                "15 dakikalık ızgarada servis bölmeleri ve randevular: bölme ya da araç başına çift rezervasyon yok; domain'de kontrol edilir ve PostgreSQL exclusion constraint'leriyle uygulanır. Araç kabulü, iş emrini aynı işlemde açar.",
                "Servisin IANA saat diliminde günlük takvim; böylece yaz saati geçişlerinde de bir gün gerçek uzunluğundadır.",
                "Kararlı hata kodlarıyla RFC 9457 problem yanıtları ve domain, uygulama, kalıcılık (Testcontainers) ve HTTP genelinde 415 test.",
                "Etkileşimli demo: sürükle-bırak planlama, açık ve koyu tema ve hangi endpoint'lerin zaten var olduğunu gösteren bir API günlüğü."
            ]
        },
        img: "images/autoflow/today.webp",
        imgCaption: { en: "Today — arrivals, bays and work in the shop", bg: "Днес – очаквани автомобили, боксове и работа в сервиза", tr: "Bugün — beklenen araçlar, servis bölmeleri ve atölyedeki işler" },
        gallery: [
            { src: "images/autoflow/schedule.webp", caption: { en: "Schedule — bays as columns on a 15-minute grid, with a booking's details", bg: "График – боксовете като колони в мрежа от 15 минути, с подробности за записа", tr: "Takvim — 15 dakikalık ızgarada sütunlar hâlinde servis bölmeleri ve randevu ayrıntıları" } },
            { src: "images/autoflow/work-order.webp", caption: { en: "Work order — lines, totals and the approved estimate with its deviation", bg: "Работна поръчка – редове, суми и одобрената оферта с отклонението от нея", tr: "İş emri — kalemler, toplamlar ve onaylanan teklif ile ondan sapma" } },
            { src: "images/autoflow/booking-conflict.webp", caption: { en: "A double booking refused with a 409 problem response, shown in local time", bg: "Двоен запис, отказан с отговор 409, показан в местно време", tr: "409 problem yanıtıyla reddedilen, yerel saatle gösterilen çift rezervasyon" } },
            { src: "images/autoflow/vehicle.webp", caption: { en: "Vehicle — VIN, odometer and service history, including earlier owners", bg: "Автомобил – VIN, километраж и сервизна история, включително на предишните собственици", tr: "Araç — VIN, kilometre sayacı ve önceki sahipler dahil servis geçmişi" } },
            { src: "images/autoflow/work-orders.webp", caption: { en: "Work order board by status", bg: "Табло с работните поръчки по статус", tr: "Duruma göre iş emri panosu" } },
            { src: "images/autoflow/api-log.webp", caption: { en: "API log — each request and its RFC 9457 problem response", bg: "API дневник – всяка заявка и нейният отговор по RFC 9457", tr: "API günlüğü — her istek ve RFC 9457 problem yanıtı" } },
            { src: "images/autoflow/schedule-dark.webp", caption: { en: "Schedule, dark theme — a booking left in a bay that went out of service", bg: "График, тъмна тема – запис в бокс, който е извън експлоатация", tr: "Takvim, koyu tema — hizmet dışı kalan bir bölmedeki randevu" } },
            { src: "images/autoflow/whats-built.webp", caption: { en: "What's built — every call the UI makes, against the backend and the roadmap", bg: "Какво е изградено – всяка заявка на интерфейса спрямо бекенда и пътната карта", tr: "Neler hazır — arayüzün yaptığı her çağrı, backend'e ve yol haritasına göre" } }
        ],
        link: "https://github.com/iamsemacakir/AutoFlow",
        live: "autoflow/"
    },
    hydra: {
        title: "Hydra",
        tags: ["UI/UX Design", "React", "Next.js", "TypeScript", "Design System", "Keycloak", "RUP"],
        desc: {
            en: "Hydra gives a team one live map of a distributed system: its services, what each one depends on, which version runs where, how healthy it is and what a failure could reach. It reads a repository's Docker Compose file without ever running it, draws the map and keeps it live as health changes arrive, with the planned work right next to the components it changes. <br><br> A team project, run with RUP. My part was the interface: I wrote the Creative Design Brief and the Design Comps (the user-interface prototype), then built the public landing page and redesigned every signed-in page in React and Next.js, in light and dark themes, for phones, and for every state a page can be in.",
            bg: "Hydra дава на екипа една жива карта на разпределена система: услугите ѝ, от какво зависи всяка от тях, коя версия къде работи, колко е здрава и докъде може да стигне един отказ. Тя чете файла Docker Compose на хранилището, без никога да го изпълнява, начертава картата и я поддържа жива, докато пристигат промените в здравето, а планираната работа стои точно до компонентите, които променя. <br><br> Екипен проект, воден по RUP. Моята част беше интерфейсът: написах творческото задание за дизайна (Creative Design Brief) и дизайн макетите (Design Comps – прототипа на потребителския интерфейс), след което изградих публичната начална страница и преработих всяка страница след вход с React и Next.js – в светла и тъмна тема, за телефони и за всяко състояние, в което може да бъде една страница.",
            tr: "Hydra, bir ekibe dağıtık bir sistemin tek bir canlı haritasını sunar: servislerini, her birinin neye bağlı olduğunu, hangi sürümün nerede çalıştığını, ne kadar sağlıklı olduğunu ve bir arızanın nereye kadar ulaşabileceğini. Bir deponun Docker Compose dosyasını hiç çalıştırmadan okur, haritayı çizer ve sağlık değişiklikleri geldikçe canlı tutar; planlanan işler de değiştirdikleri bileşenlerin hemen yanında durur. <br><br> RUP ile yürütülen bir ekip projesi. Benim payım arayüzdü: Creative Design Brief'i (yaratıcı tasarım özeti) ve Design Comps'u (kullanıcı arayüzü prototipi) yazdım; ardından herkese açık açılış sayfasını geliştirdim ve giriş sonrası tüm sayfaları React ve Next.js ile yeniden tasarladım — açık ve koyu temada, telefonlar için ve bir sayfanın içinde bulunabileceği her durum için."
        },
        workflow: {
            en: ["Live topology: every service and dependency on one map, with health, versions and an impact analysis of what a failure could reach.", "Read-only import: Hydra scans a repository's Docker Compose file, shows what it found and applies it only after you confirm.", "Boards next to the system: a bug links to the component it affects and shows up on the map.", "A landing page that tells the story in motion: the compose file is read, the map is drawn, a failure travels back along the dependencies.", "Every state designed: empty, loading, slow, offline, errors, no access, expired session — in light and dark themes and on phones."],
            bg: ["Жива топология: всяка услуга и зависимост на една карта, със здраве, версии и анализ докъде може да стигне един отказ.", "Вмъкване само за четене: Hydra сканира файла Docker Compose на хранилището, показва какво е намерила и го прилага едва след потвърждение.", "Дъски до самата система: бъгът се свързва с компонента, който засяга, и се вижда на картата.", "Начална страница, която разказва историята в движение: файлът се прочита, картата се начертава, отказът се връща назад по зависимостите.", "Проектирано всяко състояние: празно, зареждане, бавна мрежа, без връзка, грешки, без достъп, изтекла сесия – в светла и тъмна тема и на телефон."],
            tr: ["Canlı topoloji: her servis ve bağımlılık tek haritada; sağlık durumu, sürümler ve bir arızanın nereye ulaşabileceğini gösteren etki analizi.", "Salt okunur içe aktarma: Hydra deponun Docker Compose dosyasını tarar, bulduklarını gösterir ve yalnızca siz onayladıktan sonra uygular.", "Sistemin yanında panolar: bir hata, etkilediği bileşene bağlanır ve haritada görünür.", "Hikâyeyi hareketle anlatan açılış sayfası: compose dosyası okunur, harita çizilir, arıza bağımlılıklar boyunca geriye doğru ilerler.", "Her durum tasarlandı: boş, yükleniyor, yavaş ağ, çevrimdışı, hatalar, erişim yok, oturum süresi doldu — açık ve koyu temada ve telefonda."]
        },
        img: "images/hydra/landing-hero-dark.webp",
        imgCaption: { en: "Landing page — hero, dark theme", bg: "Начален екран (hero), тъмна тема", tr: "Açılış sayfası — hero, koyu tema" },
        gallery: hydraShots([
        ["landing-hero-light", "Landing page — hero, light theme", "Начален екран (hero), светла тема", "Açılış sayfası — hero, açık tema"],
        ["landing-how", "Landing page — How it works", "Начална страница — Как работи", "Açılış sayfası — Nasıl çalışır"],
        ["landing-capabilities", "Landing page — Capabilities", "Начална страница — Възможности", "Açılış sayfası — Yetenekler"],
        ["landing-explorer", "Landing page — Impact explorer, dark theme", "Изследване на влиянието (Impact explorer), тъмна тема", "Açılış sayfası — Etki gezgini, koyu tema"],
        ["landing-start", "Landing page — Get started and the closing panel", "Първи стъпки (Get started) и заключителният панел", "Açılış sayfası — Başlarken ve kapanış paneli"],
        ["signin-light", "Sign in, light theme", "Вход, светла тема", "Giriş, açık tema"],
        ["signin-dark", "Sign in, dark theme", "Вход, тъмна тема", "Giriş, koyu tema"],
        ["projects", "Projects", "Проекти", "Projeler"],
        ["new-project", "Create a project", "Създаване на проект", "Proje oluşturma"],
        ["new-project-members", "Create a project with a repository and invited members", "Създаване на проект с вмъкване на хранилище и покана на членове", "Depo ve davet edilen üyelerle proje oluşturma", true],
        ["import", "Import a repository", "Вмъкване на хранилище", "Depo içe aktarma"],
        ["import-azure-devops", "Import a repository from Azure DevOps", "Вмъкване на хранилище от Azure DevOps", "Azure DevOps'tan depo içe aktarma", true],
        ["overview", "Project overview", "Преглед на проекта (Overview)", "Proje özeti"],
        ["overview-lower", "Project overview — lower part", "Overview – долната част", "Proje özeti — alt kısım"],
        ["topology", "Topology — the live map", "Топология – живата карта", "Topoloji — canlı harita"],
        ["topology-impact", "Impact analysis — what a failure could reach", "Анализ на влиянието – докъде може да стигне един отказ", "Etki analizi — bir arızanın nereye ulaşabileceği"],
        ["topology-edge", "A dependency and its evidence", "Зависимост и нейните улики", "Bir bağımlılık ve kanıtları"],
        ["topology-dark", "Topology during impact analysis, dark theme", "Топология по време на анализ на влиянието, тъмна тема", "Etki analizi sırasında topoloji, koyu tema"],
        ["boards", "Boards", "Дъски (Boards)", "Panolar"],
        ["boards-drawer", "A work item in the side panel", "Work item в страничния панел", "Yan paneldeki iş öğesi"],
        ["backlog", "Backlog", "Изглед Backlog", "Backlog görünümü"],
        ["boards-sprint", "Board of the current sprint", "Дъска на текущия спринт", "Güncel sprintin panosu", true],
        ["work-item-fields", "Work item with sprint, dates and custom fields", "Work item със спринт, дати и потребителски полета", "Sprint, tarihler ve özel alanlarla iş öğesi", true],
        ["backlog-sprints", "Backlog grouped by sprint", "Изглед Backlog, групиран по спринт", "Sprintlere göre gruplanmış backlog", true],
        ["sprints", "Sprints view and creating a sprint", "Изглед Sprints и създаване на спринт", "Sprint görünümü ve sprint oluşturma", true],
        ["custom-fields", "Custom work item fields (Settings)", "Потребителски полета на work item-ите (Settings)", "Özel iş öğesi alanları (Ayarlar)", true],
        ["components", "Components", "Компоненти", "Bileşenler"],
        ["component-add", "Adding a component by hand", "Ръчно добавяне на компонент", "Elle bileşen ekleme", true],
        ["environments", "Environments", "Среди", "Ortamlar"],
        ["comparison", "Compare environments", "Сравнение на среди", "Ortam karşılaştırma"],
        ["events", "Events", "Събития", "Olaylar"],
        ["deployments", "Deployments", "Внедрявания", "Dağıtımlar"],
        ["state-scan-running", "Integrations — a scan shows its progress", "Интеграции – сканирането показва работата си", "Entegrasyonlar — tarama ilerlemesini gösterir"],
        ["settings", "Settings", "Настройки", "Ayarlar"],
        ["settings-members", "Settings — members, roles and invitations", "Настройки: членове, роли и покани", "Ayarlar — üyeler, roller ve davetler", true],
        ["phone-public", "Landing page and sign-in on a phone", "Началната страница и входът на телефон", "Telefonda açılış sayfası ve giriş"],
        ["phone-app", "Overview, topology, board and deployments on a phone (dark theme)", "Overview, топология, дъска и внедрявания на телефон (тъмна тема)", "Telefonda özet, topoloji, pano ve dağıtımlar (koyu tema)"],
        ["phone-states", "Offline, slow network, success and no results on a phone", "Без връзка, бавна мрежа, успех и няма резултати на телефон", "Telefonda çevrimdışı, yavaş ağ, başarı ve sonuç yok durumları"],
        ["state-empty-projects", "No projects yet", "Все още няма проекти", "Henüz proje yok"],
        ["state-empty-topology", "A map with nothing to draw yet", "Карта, на която още няма какво да се изчертае", "Henüz çizilecek bir şey olmayan harita"],
        ["state-loading-overview", "Overview while it loads", "Overview, докато се зарежда", "Yüklenirken proje özeti"],
        ["state-error-overview", "The server returned an error", "Сървърът върна грешка", "Sunucu hata döndürdü"],
        ["state-offline", "Offline", "Без връзка", "Çevrimdışı"],
        ["state-no-results-topology", "A typo in the topology search", "Правописна грешка в търсенето на топологията", "Topoloji aramasında yazım hatası"],
        ["state-access-denied", "No access to the project", "Няма достъп до проекта", "Projeye erişim yok"],
        ["state-draft-board", "An unsaved work item is offered back", "Незаписан work item се предлага обратно", "Kaydedilmemiş iş öğesi geri sunulur"],
        ["state-validation", "Form errors", "Грешки във формуляр", "Form hataları"],
        ["state-success-dark", "Environment added, dark theme", "Добавена среда, тъмна тема", "Ortam eklendi, koyu tema"],
        ["navigation-map", "Navigation map between the pages", "Карта на навигацията между страниците", "Sayfalar arası gezinme haritası"],
        ["anatomy", "Anatomy of a workspace page", "Анатомия на страница в работното пространство", "Bir çalışma alanı sayfasının anatomisi"],
        ["style-colour-light", "Design system — colours, light theme", "Дизайн система – цветове, светла тема", "Tasarım sistemi — renkler, açık tema"],
        ["style-colour-dark", "Design system — colours, dark theme", "Дизайн система – цветове, тъмна тема", "Tasarım sistemi — renkler, koyu tema"],
        ["style-type", "Design system — typography", "Дизайн система – типография", "Tasarım sistemi — tipografi"],
        ["style-blocks-light", "Design system — building blocks, light theme", "Дизайн система – градивни елементи, светла тема", "Tasarım sistemi — yapı taşları, açık tema"],
        ]),
        link: "https://github.com/iamsemacakir/hydra/tree/feature/ui-redesign"
    },
    parksmart: {
        title: "ParkSmart",
        tags: ["JavaScript", "HTML", "CSS", "SVG", "Canvas", "Responsive Design", "Accessibility"],
        desc: {
            en: "ParkSmart is a parking lot manager that runs in the browser. A live map shows every bay from above, drawn to scale like an aerial photo, with cars that drive in from the street, back out of their bays and leave through the barrier. It checks cars in and out with the right fee, sends each arrival to the best free bay and keeps a history you can search, chart and export. <br><br> Plain JavaScript with no framework and no build step: open the page and it works.",
            bg: "ParkSmart е приложение за управление на паркинг, което работи в браузъра. Жива карта показва всяко място отгоре, начертано в мащаб като въздушна снимка, с коли, които влизат от улицата, излизат на заден ход от местата си и напускат през бариерата. Регистрира влизане и излизане с правилната такса, насочва всяка кола към най-доброто свободно място и пази история, която може да се търси, визуализира и експортира. <br><br> Чист JavaScript без фреймуърк и без билд стъпка: отваряте страницата и работи.",
            tr: "ParkSmart, tarayıcıda çalışan bir otopark yönetim uygulamasıdır. Canlı harita her park yerini yukarıdan, bir hava fotoğrafı gibi ölçekli gösterir; arabalar sokaktan girer, park yerinden geri çıkar ve bariyerden ayrılır. Araç giriş ve çıkışlarını doğru ücretle kaydeder, her gelen aracı en uygun boş yere yönlendirir ve aranabilir, grafiklenebilir ve dışa aktarılabilir bir geçmiş tutar. <br><br> Framework ve derleme adımı olmadan saf JavaScript: sayfayı açın, çalışsın."
        },
        workflow: {
            en: ["Aerial-view map painted on a canvas: worn asphalt, faded paint, trees and light poles with shadows, and four car body styles.", "Smart bay assignment for EV and accessible needs, with the route drawn from the gate.", "Check-out with an itemised receipt, plus history, CSV export, insights charts and a usage heatmap.", "Light and dark themes, a phone layout, keyboard use and screen reader labels."],
            bg: ["Карта с изглед от въздуха, рисувана на canvas: износен асфалт, избеляла маркировка, дървета и стълбове с осветление със сенки и четири вида коли.", "Умно разпределение на местата според нуждите (електромобил, достъпност), с начертан маршрут от бариерата.", "Излизане с подробна касова бележка, история, експорт в CSV, графики и топлинна карта на използването.", "Светла и тъмна тема, оформление за телефон, работа с клавиатура и етикети за екранни четци."],
            tr: ["Canvas üzerinde çizilen hava görünümlü harita: aşınmış asfalt, solmuş boya, gölgeli ağaçlar ve aydınlatma direkleri ile dört farklı araç tipi.", "Elektrikli araç ve erişilebilirlik ihtiyaçlarına göre akıllı park yeri ataması ve bariyerden çizilen rota.", "Ayrıntılı fişle çıkış, geçmiş, CSV dışa aktarma, grafikler ve kullanım ısı haritası.", "Açık ve koyu tema, telefon düzeni, klavye kullanımı ve ekran okuyucu etiketleri."]
        },
        img: "images/parksmart/lot-map.webp",
        gallery: ["images/parksmart/cars.webp", "images/parksmart/phone.webp", "images/parksmart/insights-dark.webp"],
        link: "https://github.com/iamsemacakir/ParkSmart",
        live: "https://iamsemacakir.github.io/ParkSmart/"
    },
    "cpp-http-server": {
        title: "C++ HTTP Server",
        tags: ["C++17", "POSIX Sockets", "HTTP/1.1", "Multithreading", "CMake", "Linux"],
        desc: {
            en: "A small HTTP/1.1 web server written from scratch in modern C++ (C++17), with no frameworks: just POSIX sockets and the standard library. It parses raw requests straight off the socket, routes them to handlers, serves static files safely and answers many clients at once from its own thread pool, keeping connections alive between requests. <br><br> Built step by step from a roadmap, each feature in its own branch, to understand how the web works under the hood.",
            bg: "Малък HTTP/1.1 уеб сървър, написан от нулата на модерен C++ (C++17), без фреймуърци: само POSIX сокети и стандартната библиотека. Чете суровите заявки направо от сокета, насочва ги към обработчици, сервира безопасно статични файлове и обслужва много клиенти едновременно чрез собствен пул от нишки, като пази връзките отворени между заявките. <br><br> Изграден стъпка по стъпка по пътна карта, всяка функционалност в отделен клон, за да разбера как работи уебът „под капака“.",
            tr: "Modern C++ (C++17) ile sıfırdan yazılmış, framework kullanmayan küçük bir HTTP/1.1 web sunucusu: yalnızca POSIX soketleri ve standart kütüphane. Ham istekleri doğrudan soketten okur, işleyicilere yönlendirir, statik dosyaları güvenli şekilde sunar ve kendi iş parçacığı havuzuyla aynı anda birçok istemciye yanıt verirken bağlantıları istekler arasında açık tutar. <br><br> Web'in perde arkasında nasıl çalıştığını anlamak için bir yol haritasına göre adım adım, her özellik ayrı bir dalda geliştirildi."
        },
        workflow: {
            en: ["HTTP/1.1 request parser and response builder: request line, headers, body by Content-Length, status codes and automatic Date, Server and Content-Length headers.", "Router with path parameters (/users/:id), percent-decoded query strings, 404 and 405 with an Allow header, and HEAD answered automatically for GET routes.", "Static files with MIME types, guarded against path traversal: .., encoded %2e%2e, hidden files and symlinks out of the root get 403. Custom HTML error pages.", "Its own thread pool with per-client timeouts, keep-alive and pipelined requests, a thread-safe access log, a config file and command-line options."],
            bg: ["Парсър на заявки и конструктор на отговори за HTTP/1.1: ред на заявката, заглавки, тяло по Content-Length, статус кодове и автоматични заглавки Date, Server и Content-Length.", "Рутер с параметри в пътя (/users/:id), декодирани параметри на заявката, 404 и 405 със заглавка Allow и автоматичен отговор на HEAD за GET маршрутите.", "Статични файлове с MIME типове, защитени от path traversal: .., кодирано %2e%2e, скрити файлове и символни връзки извън основната папка получават 403. Собствени HTML страници за грешки.", "Собствен пул от нишки с таймаут за всеки клиент, keep-alive и последователни (pipelined) заявки, нишково-безопасен лог на достъпа, конфигурационен файл и опции от командния ред."],
            tr: ["HTTP/1.1 istek ayrıştırıcı ve yanıt oluşturucu: istek satırı, başlıklar, Content-Length ile gövde, durum kodları ve otomatik Date, Server ve Content-Length başlıkları.", "Yol parametreli yönlendirici (/users/:id), çözümlenmiş sorgu dizeleri, Allow başlıklı 404 ve 405 yanıtları ve GET rotaları için otomatik HEAD yanıtı.", "MIME türleriyle statik dosyalar ve dizin aşımına (path traversal) karşı koruma: .., kodlanmış %2e%2e, gizli dosyalar ve kök dışına çıkan sembolik bağlantılar 403 alır. Özel HTML hata sayfaları.", "İstemci başına zaman aşımlı kendi iş parçacığı havuzu, keep-alive ve ardışık (pipelined) istekler, iş parçacığı güvenli erişim günlüğü, yapılandırma dosyası ve komut satırı seçenekleri."]
        },
        img: "images/cpp-http-server/server-log.webp",
        imgCaption: { en: "The server's access log while it answers a browser and curl", bg: "Логът на сървъра, докато отговаря на браузър и curl", tr: "Sunucu bir tarayıcıya ve curl'e yanıt verirken erişim günlüğü" },
        gallery: [
            { src: "images/cpp-http-server/routing.webp", caption: { en: "Path parameters, a decoded query string and 405 with an Allow header", bg: "Параметри в пътя, декодирана заявка и 405 със заглавка Allow", tr: "Yol parametreleri, çözümlenmiş sorgu dizesi ve Allow başlıklı 405" } },
            { src: "images/cpp-http-server/path-traversal.webp", caption: { en: "Attempts to get out of the document root are answered with 403", bg: "Опитите за излизане от основната папка получават 403", tr: "Kök dizinin dışına çıkma denemeleri 403 ile yanıtlanır" } },
            { src: "images/cpp-http-server/browser.webp", caption: { en: "A static page and the custom 404 page in the browser", bg: "Статична страница и собствената страница 404 в браузъра", tr: "Tarayıcıda statik bir sayfa ve özel 404 sayfası" } },
            { src: "images/cpp-http-server/command-line.webp", caption: { en: "Command-line options, and a clear error for a bad value", bg: "Опции от командния ред и ясна грешка при невалидна стойност", tr: "Komut satırı seçenekleri ve hatalı bir değerde anlaşılır hata" } },
        ],
        link: "https://github.com/iamsemacakir/cpp-http-server"
    },
    "mail-assistant": {
        title: "Mail Assistant",
        tags: ["Python", "GitHub Actions", "Gmail API", "OAuth 2.0", "Claude API", "ntfy", "Automation"],
        desc: {
            en: "Mail Assistant is my own assistant for my four Gmail accounts. Every 30 minutes GitHub Actions runs a Python script that reads new mail through the Gmail API, has Claude put each email in a folder with a one-line summary, unsubscribes from ads and sends the important emails to my phone through ntfy. Every morning at 8:00 it sends a short summary of the day. <br><br> Safety comes first: hard rules sit on top of the model, an unclear answer changes nothing, starred mail is never trashed, and unsubscribing only uses signed one-click links.",
            bg: "Mail Assistant е моят личен асистент за четирите ми Gmail пощи. На всеки 30 минути GitHub Actions пуска Python скрипт, който чете новите писма през Gmail API, оставя Claude да сложи всяко писмо в папка с резюме от едно изречение, отписва ме от рекламите и праща важните писма на телефона ми чрез ntfy. Всяка сутрин в 8:00 изпраща кратко обобщение на деня. <br><br> Сигурността е на първо място: твърди правила стоят над модела, неясен отговор не променя нищо, писмата със звезда никога не отиват в кошчето, а отписването става само чрез подписани връзки с едно щракване.",
            tr: "Mail Assistant, dört Gmail hesabım için kendi asistanım. GitHub Actions her 30 dakikada bir Python betiği çalıştırır: betik yeni e-postaları Gmail API ile okur, Claude'a her e-postayı tek cümlelik bir özetle bir klasöre yerleştirtir, reklam listelerinden aboneliğimi iptal eder ve önemli e-postaları ntfy ile telefonuma gönderir. Her sabah 8:00'de günün kısa bir özetini yollar. <br><br> Önce güvenlik: modelin üzerinde katı kurallar vardır, belirsiz bir yanıt hiçbir şeyi değiştirmez, yıldızlı e-postalar asla çöp kutusuna gitmez ve abonelik iptali yalnızca imzalı tek tıklamalı bağlantılarla yapılır."
        },
        workflow: {
            en: ["Runs on GitHub Actions every 30 minutes, with an 8:00 morning summary and a one-time backfill that sorts all mail since a chosen date.", "Claude Haiku sorts 10 emails per request into folders like Work, Home and Finance. Less important mail goes only to its folder, and ads are unsubscribed and moved to Trash.", "Safety rules: routine Google notices never count as important (only an account-deletion warning does), starred mail is never trashed, and a missing or unclear answer leaves the email untouched.", "18 unit tests must pass before every run, Claude's cost is tracked with a budget cap for big backfills, and every run saves a report to a status branch."],
            bg: ["Работи в GitHub Actions на всеки 30 минути, със сутрешно обобщение в 8:00 и еднократно подреждане на всички писма от избрана дата насам.", "Claude Haiku подрежда по 10 писма на заявка в папки като Работа, Дом и Финанси. По-маловажните писма отиват само в папката си, а от рекламите се отписва и ги мести в кошчето.", "Правила за сигурност: рутинните известия от Google никога не са важни (важно е само предупреждение за изтриване на акаунта), писмата със звезда не отиват в кошчето, а липсващ или неясен отговор оставя писмото непипнато.", "18 unit теста трябва да минат преди всяко пускане, разходът за Claude се следи с лимит за големите подреждания, а всяко пускане записва отчет в клона status."],
            tr: ["Her 30 dakikada bir GitHub Actions üzerinde çalışır; 8:00'de sabah özeti ve seçilen bir tarihten bu yana tüm e-postaları bir kerede düzenleyen toplu işlem de vardır.", "Claude Haiku istek başına 10 e-postayı İş, Ev ve Finans gibi klasörlere ayırır. Daha az önemli e-postalar yalnızca kendi klasörüne gider; reklamlardan abonelik iptal edilir ve çöp kutusuna taşınır.", "Güvenlik kuralları: Google'ın rutin bildirimleri asla önemli sayılmaz (yalnızca hesap silme uyarısı sayılır), yıldızlı e-postalar çöp kutusuna gitmez ve eksik ya da belirsiz bir yanıt e-postaya dokunmaz.", "Her çalıştırmadan önce 18 birim testinin geçmesi gerekir, Claude maliyeti büyük toplu işlemlerde bütçe sınırıyla izlenir ve her çalıştırma status dalına bir rapor kaydeder."]
        },
        img: "images/mail-assistant/how-it-works.webp",
        imgCaption: { en: "How it works", bg: "Как работи", tr: "Nasıl çalışır" },
        gallery: [
            { src: "images/mail-assistant/notifications.webp", caption: { en: "Push notifications through ntfy (sample data)", bg: "Известия на телефона чрез ntfy (примерни данни)", tr: "ntfy ile telefona bildirimler (örnek veriler)" } },
            { src: "images/mail-assistant/tests.webp", caption: { en: "The 18 unit tests that must pass before it touches any mail", bg: "18-те unit теста, които трябва да минат, преди да пипне писмата", tr: "E-postalara dokunmadan önce geçmesi gereken 18 birim testi" } },
            { src: "images/mail-assistant/workflow.webp", caption: { en: "The GitHub Actions schedule: every 30 minutes, 8:00 and backfill", bg: "Графикът в GitHub Actions: на всеки 30 минути, в 8:00 и еднократно подреждане", tr: "GitHub Actions zamanlaması: her 30 dakikada bir, 8:00'de ve toplu düzenleme" } },
        ],
        // The repository is private, so the popup says so instead of linking to it.
        link: null
    },
    langforu: {
        title: "LangForU",
        tags: ["Java", "Spring Boot", "MySQL", "OpenAI API", "Thymeleaf", "HTML/CSS/JS"],
        desc: {
            en: `"LangForU" is a comprehensive web platform designed as a software engineering diploma project. Its primary goal is to provide an interactive and effective language learning environment specifically tailored for Bulgarian-speaking users. The project adopts a holistic educational approach, combining structured lessons with modern digital technologies and artificial intelligence. <br><br> A central feature is the AI-powered virtual assistant, "Sevi". Built using the OpenAI API, "Sevi" offers personalized support, explains exercises, and assists in automated evaluation of written essays.`,
            bg: `„LangForU“ е цялостна уеб платформа, проектирана като дипломен проект по софтуерно инженерство. Основната ѝ цел е да осигури интерактивна и ефективна среда за езиково обучение, специално адаптирана за българоговорящи потребители. Проектът възприема холистичен образователен подход, комбинирайки структурирани уроци с модерни дигитални технологии и изкуствен интелект. <br><br> Централна функция е базираният на AI виртуален асистент „Sevi“. Изграден с помощта на OpenAI API, „Sevi“ предлага персонализирана поддръжка.`,
            tr: `"LangForU", yazılım mühendisliği bitirme projesi olarak tasarlanmış kapsamlı bir web platformudur. Temel amacı, özellikle Bulgarca konuşan kullanıcılar için tasarlanmış etkileşimli ve etkili bir dil öğrenme ortamı sağlamaktır. Proje, yapılandırılmış dersleri modern dijital teknolojiler ve yapay zeka ile birleştirerek bütünsel bir eğitim yaklaşımı benimser. <br><br> En önemli özelliği, yapay zeka destekli sanal asistan "Sevi"dir.`
        },
        workflow: {
            en: ["Structured Educational Courses with multimedia content and instant feedback.", "Final Exam Module with automated grading and PDF certificate generation.", "Community Blog Section for educational articles and user engagement.", "Comprehensive Administrative Panel for full platform control."],
            bg: ["Структурирани образователни курсове с мултимедийно съдържание и незабавна обратна връзка.", "Модул за финален изпит с автоматизирано оценяване и генериране на PDF сертификати.", "Блог секция на общността за образователни статии и ангажиране на потребителите.", "Изчерпателен административен панел за пълен контрол върху платформата."],
            tr: ["Multimedya içeriği ve anında geri bildirim sunan Yapılandırılmış Eğitim Kursları.", "Otomatik notlandırma ve PDF sertifika oluşturma özellikli Final Sınavı Modülü.", "Eğitim makaleleri ve kullanıcı etkileşimi için Topluluk Blog Bölümü.", "Tam platform kontrolü için Kapsamlı Yönetim Paneli."]
        },
        img: "images/langforu/index.webp",
        gallery: ["images/langforu/courses.webp", "images/langforu/blog.webp", "images/langforu/blog-details.webp"],
        link: "https://github.com/semayashar/LangForU_2025",
        live: "https://langforu.onrender.com/"
    },
    travelis: {
        title: "Travelis",
        tags: ["ASP.NET Core", "C#", "MS SQL Server", "Dapper", "AI Recommendations", "Clean Architecture"],
        desc: {
            en: "Travelis is an intelligent booking system unifying key travel elements—accommodations, transport (taxis, car rentals), and attractions—into a single platform. Built with Clean Architecture and ASP.NET Core 10, it ensures high-performance data access via Dapper and MS SQL Server. The system features AI-driven personalized recommendations hosted on a separate Ubuntu server, alongside strict security with JWT, 2FA, and hashed passwords.",
            bg: "Travelis е интелигентна система за резервации, която обединява в една платформа ключови елементи на пътуването - настаняване, транспорт (такси, коли под наем) и атракции. Изградена е с Clean Architecture и ASP.NET Core 10, като осигурява високопроизводителен достъп до данни чрез Dapper и MS SQL Server. Системата включва AI-базирани персонализирани препоръки, хоствани на отделен Ubuntu сървър, както и строга сигурност с JWT, 2FA и хеширани пароли.",
            tr: "Travelis, konaklama, ulaşım (taksi, araç kiralama) ve turistik yerler gibi temel seyahat unsurlarını tek bir platformda birleştiren akıllı bir rezervasyon sistemidir. Clean Architecture ve ASP.NET Core 10 ile inşa edilmiş olup, Dapper ve MS SQL Server aracılığıyla yüksek performanslı veri erişimi sağlar. Sistem, ayrı bir Ubuntu sunucusunda barındırılan yapay zeka destekli kişiselleştirilmiş önerilerin yanı sıra JWT, 2FA ve şifrelenmiş parolalar ile sıkı bir güvenlik sunar."
        },
        workflow: {
            en: ["Role-based access for Clients, Hotel Admins, and System Admins.", "Centralized booking for hotels, taxis, and rental cars.", "AI-powered attraction & hotel recommendations.", "Robust security: JWT Auth, Parameterized Queries, and 2FA."],
            bg: ["Ролеви достъп за Клиенти, Хотелски и Системни администратори.", "Централизирани резервации за хотели, таксита и коли под наем.", "AI-базирани препоръки за атракции и хотели.", "Висока сигурност: JWT Auth, Параметризирани заявки и 2FA."],
            tr: ["Müşteriler, Otel ve Sistem Yöneticileri için rol tabanlı erişim.", "Oteller, taksiler ve kiralık araçlar için merkezi rezervasyon.", "Yapay zeka destekli turistik yer ve otel önerileri.", "Güçlü güvenlik: JWT Auth, Parametreli Sorgular ve 2FA."]
        },
        img: "images/travelis/index.webp",
        gallery: ["images/travelis/account-account.webp", "images/travelis/hotels-hotel-grid.webp", "images/travelis/support-ticket-list.webp"],
        link: "https://github.com/semayashar",
        live: "https://travelis.sadulov.com/"
    },
    sportarete: {
        title: "SportArete",
        tags: ["C#", "ASP.NET Core MVC", "Entity Framework", "SQL Server", "NUnit"],
        desc: {
            en: "Developed a full-featured e-commerce system offering sports equipment. The platform includes a complete cart system, secure checkout, product reviews, and a dedicated admin dashboard for inventory management.",
            bg: "Разработих пълнофункционална система за електронна търговия, предлагаща спортно оборудване. Платформата включва завършена система за пазарска количка, сигурно плащане, отзиви за продукти и специално административно табло за управление на инвентара.",
            tr: "Spor ekipmanları sunan tam özellikli bir e-ticaret sistemi geliştirdim. Platform; eksiksiz bir sepet sistemi, güvenli ödeme, ürün incelemeleri ve envanter yönetimi için özel bir yönetici paneli içeriyor."
        },
        workflow: {
            en: ["Applied MVC architecture for clean separation of concerns.", "Implemented unit testing using NUnit to ensure application stability."],
            bg: ["Приложих MVC архитектура за чисто разделяне на отговорностите.", "Внедрих unit тестове с помощта на NUnit, за да гарантирам стабилността на приложението."],
            tr: ["Sorumlulukların net bir şekilde ayrılması için MVC mimarisini uyguladım.", "Uygulama kararlılığını sağlamak için NUnit kullanarak birim testleri entegre ettim."]
        },
        img: "images/sportarete/index.webp",
        gallery: ["images/sportarete/allProducts.webp", "images/sportarete/categories.webp", "images/sportarete/brands.webp"],
        link: "https://github.com/semayashar"
    },
    conexion: {
        title: "Conexion",
        tags: ["C#", "ASP.NET Core", "Clean Architecture", "SQL Server", "Bootstrap"],
        desc: {
            en: "Designed a scalable backend using Clean Architecture principles for a comprehensive Social Media Platform. Focuses on robust domain separation and highly responsive UI interactions.",
            bg: "Проектирах мащабируем бекенд, използвайки принципите на Clean Architecture за всеобхватна платформа за социални медии. Фокусът е върху стабилното разделяне на домейна и изключително отзивчивите UI взаимодействия.",
            tr: "Kapsamlı bir Sosyal Medya Platformu için Clean Architecture ilkelerini kullanarak ölçeklenebilir bir arka uç tasarladım. Güçlü alan (domain) ayrımına ve yüksek yanıt hızına sahip kullanıcı arayüzü etkileşimlerine odaklanıyor."
        },
        workflow: {
            en: ["Engineered scalable modules for posts, likes, comments, and user profiles.", "Built a responsive, user-friendly UI using Bootstrap and SCSS."],
            bg: ["Създадох мащабируеми модули за публикации, харесвания, коментари и потребителски профили.", "Изградих отзивчив и удобен за потребителя интерфейс с помощта на Bootstrap и SCSS."],
            tr: ["Gönderiler, beğeniler, yorumlar ve kullanıcı profilleri için ölçeklenebilir modüller geliştirdim.", "Bootstrap ve SCSS kullanarak duyarlı, kullanıcı dostu bir arayüz oluşturdum."]
        },
        img: "images/conexion/index.webp",
        gallery: ["images/conexion/connect.webp", "images/conexion/about.webp", "images/conexion/privacy.webp"],
        link: "https://github.com/semayashar"
    },
    portfolio: {
        title: "Portfolio",
        tags: ["HTML", "Tailwind CSS", "JavaScript", "Web3Forms", "GitHub Pages"],
        desc: {
            en: "This site: a personal portfolio designed like a developer's desk, with draggable sticky notes, flip-over certificates and a project browser styled as a Finder window. It is available in English, Bulgarian and Turkish, with light and dark themes. <br><br> Built with plain HTML, Tailwind CSS and JavaScript, tuned for fast loading and sized for phones, tablets and large screens.",
            bg: "Този сайт: лично портфолио, проектирано като бюро на програмист, с бележки, които се местят, сертификати, които се обръщат, и браузър за проекти във вид на прозорец на Finder. Достъпен е на английски, български и турски, със светла и тъмна тема. <br><br> Изграден с HTML, Tailwind CSS и JavaScript, оптимизиран за бързо зареждане и пригоден за телефони, таблети и големи екрани.",
            tr: "Bu site: sürüklenebilir notlar, çevrilebilen sertifikalar ve Finder penceresi tarzında bir proje tarayıcısıyla bir yazılımcı masası gibi tasarlanmış kişisel portföyüm. İngilizce, Bulgarca ve Türkçe olarak, açık ve koyu temalarla sunuluyor. <br><br> HTML, Tailwind CSS ve JavaScript ile geliştirildi; hızlı yüklenecek şekilde optimize edildi ve telefon, tablet ve büyük ekranlara uyumlu."
        },
        workflow: {
            en: ["Interactive desk: drag the notes and cards, flip the certificates.", "Three languages (EN / BG / TR) and a remembered light / dark theme.", "Contact form that delivers messages straight to my inbox.", "Optimized images and self-hosted assets for fast loading."],
            bg: ["Интерактивно бюро: местете бележките и картите, обръщайте сертификатите.", "Три езика (EN / BG / TR) и запомняне на светла / тъмна тема.", "Форма за контакт, която доставя съобщенията директно в пощата ми.", "Оптимизирани изображения и локални ресурси за бързо зареждане."],
            tr: ["Etkileşimli masa: notları ve kartları sürükleyin, sertifikaları çevirin.", "Üç dil (EN / BG / TR) ve hatırlanan açık / koyu tema.", "Mesajları doğrudan e-posta kutuma ileten iletişim formu.", "Hızlı yükleme için optimize edilmiş görseller ve yerel kaynaklar."]
        },
        img: "images/portfolio/home.webp",
        gallery: ["images/portfolio/about.webp", "images/portfolio/skills.webp", "images/portfolio/certificates.webp"],
        link: "https://github.com/iamsemacakir/iamsemacakir.github.io"
    }
};

// --- 2. APPLICATION BOOTSTRAP ---
const LANGUAGE_BUTTON_ACTIVE = "px-3 py-1 text-xs font-bold rounded bg-white dark:bg-gray-700 shadow-sm text-primary transition-all";
const LANGUAGE_BUTTON_INACTIVE = "px-3 py-1 text-xs font-bold rounded text-slate-500 hover:text-primary transition-all";

let activeProjectId = null;
let lastFocusedElement = null;

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    initRevealOnScroll();
    initMotionScopes();
    initTheme();
    initLanguageControls();
    initMobileMenu();
    initScrollTargets();
    initScrollProgress();
    initCursorSpotlight();
    initSkillFilters();
    initProjectBrowser();
    initCertificateCards();
    initLazyVisibleImages();
    initImageFallbacks();
    initModalControls();
    initFullscreenSwipe();
    initActiveNavigation();
    initContactForm();

    document.querySelectorAll('.draggable').forEach(makeDraggable);
    changeLanguage(localStorage.getItem('pref-lang') || 'en');
}

function initRevealOnScroll() {
    const revealItems = Array.from(document.querySelectorAll('[data-aos]'));
    if (!revealItems.length) return;

    revealItems.forEach((item) => {
        item.style.setProperty('--reveal-delay', `${Number(item.dataset.aosDelay || 0)}ms`);
        item.style.setProperty('--reveal-duration', `${Number(item.dataset.aosDuration || 800)}ms`);
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealItems.forEach((item) => item.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
}

function initMotionScopes() {
    const motionScopes = [
        document.getElementById('welcomePage'),
        ...document.querySelectorAll('.language-card')
    ].filter(Boolean);

    if (!motionScopes.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        motionScopes.forEach((scope) => scope.classList.add('is-motion-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle('is-motion-visible', entry.isIntersecting);
        });
    }, { rootMargin: '120px 0px', threshold: 0.05 });

    motionScopes.forEach((scope) => observer.observe(scope));
}

function initLazyVisibleImages(root = document) {
    const images = Array.from(root.querySelectorAll('img[data-src]'));
    if (!images.length) return;

    const loadImage = (image) => {
        if (!image.dataset.src) return;
        image.src = image.dataset.src;
        image.removeAttribute('data-src');
        applyImageFallback(image);
    };

    if (!('IntersectionObserver' in window)) {
        images.forEach(loadImage);
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            loadImage(entry.target);
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '300px 0px', threshold: 0.01 });

    images.forEach((image) => observer.observe(image));
}

function initTheme() {
    const themeButtons = [
        document.getElementById('theme-toggle'),
        document.getElementById('theme-toggle-mobile')
    ].filter(Boolean);
    const themeIcons = [
        document.getElementById('theme-toggle-icon'),
        document.getElementById('theme-toggle-icon-mobile')
    ].filter(Boolean);

    const setTheme = (isDark) => {
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.theme = isDark ? 'dark' : 'light';
        const iconClass = isDark ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-slate-600';
        themeIcons.forEach((icon) => {
            icon.className = iconClass;
        });
    };

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(localStorage.theme === 'dark' || (!('theme' in localStorage) && prefersDark));

    themeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            setTheme(!document.documentElement.classList.contains('dark'));
        });
    });
}

function initLanguageControls() {
    document.querySelectorAll('[data-language-option]').forEach((button) => {
        button.addEventListener('click', () => changeLanguage(button.dataset.languageOption));
    });
}

function initMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const openButton = document.getElementById('mobile-menu-btn');
    const closeButton = document.getElementById('close-menu-btn');
    if (!menu || !openButton || !closeButton) return;

    const closeMenu = () => {
        menu.classList.add('hidden');
        document.body.classList.remove('is-locked');
    };

    openButton.addEventListener('click', () => {
        menu.classList.remove('hidden');
        document.body.classList.add('is-locked');
        closeButton.focus();
    });

    closeButton.addEventListener('click', closeMenu);
    document.querySelectorAll('.mobile-link').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });
}

function initScrollTargets() {
    document.querySelectorAll('[data-scroll-target]').forEach((button) => {
        button.addEventListener('click', () => {
            document.getElementById(button.dataset.scrollTarget)?.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function initScrollProgress() {
    const progress = document.getElementById('scroll-progress');
    if (!progress) return;

    const updateProgress = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        progress.style.width = `${Math.min(percent, 100)}%`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
}

function initCursorSpotlight() {
    const spotlight = document.getElementById('cursor-spotlight');
    if (!spotlight || window.matchMedia('(pointer: coarse)').matches) return;

    let pendingFrame = null;
    let nextX = 0;
    let nextY = 0;

    window.addEventListener('pointermove', (event) => {
        nextX = event.clientX;
        nextY = event.clientY;

        if (pendingFrame) return;
        pendingFrame = requestAnimationFrame(() => {
            spotlight.style.setProperty('--x', `${nextX}px`);
            spotlight.style.setProperty('--y', `${nextY}px`);
            spotlight.style.opacity = '1';
            pendingFrame = null;
        });
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
        spotlight.style.opacity = '0';
    });
}

function initSkillFilters() {
    const filters = document.querySelectorAll('[data-skill-filter]');
    const skillCloud = document.getElementById('skill-cloud');
    if (!filters.length || !skillCloud) return;

    const chips = Array.from(skillCloud.querySelectorAll('[data-skill-category]'));

    filters.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.dataset.skillFilter;
            filters.forEach((item) => item.classList.toggle('is-active', item === button));

            chips.forEach((chip) => {
                const isMatch = filter === 'all' || chip.dataset.skillCategory === filter;
                chip.classList.toggle('is-muted', !isMatch);
            });
        });
    });
}

function initProjectBrowser() {
    const projectCards = Array.from(document.querySelectorAll('[data-project-id]'));
    const projectFilters = Array.from(document.querySelectorAll('[data-project-filter]'));

    projectCards.forEach((card) => {
        card.addEventListener('click', () => openModal(card.dataset.projectId));
    });

    projectFilters.forEach((filterButton) => {
        filterButton.setAttribute('aria-pressed', String(filterButton.classList.contains('is-active')));
        filterButton.addEventListener('click', () => {
            const filter = filterButton.dataset.projectFilter;
            projectFilters.forEach((button) => {
                const isActive = button === filterButton;
                button.classList.toggle('is-active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });

            projectCards.forEach((card) => {
                const tags = card.dataset.projectTags?.split(' ') || [];
                card.classList.toggle('is-hidden', filter !== 'all' && !tags.includes(filter));
            });
        });
    });
}

function initCertificateCards() {
    document.querySelectorAll('[data-flip-card]').forEach((card) => {
        card.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            flipCard(card);
        });
    });
}

function initImageFallbacks(root = document) {
    root.querySelectorAll('img[data-fallback]').forEach(applyImageFallback);
}

function applyImageFallback(image) {
    image.onerror = () => {
        if (image.src === image.dataset.fallback) return;
        image.removeAttribute('srcset');
        image.src = image.dataset.fallback;
    };
}

function initModalControls() {
    const projectModal = document.getElementById('project-modal');
    const fullscreenViewer = document.getElementById('fs-viewer');

    document.querySelector('[data-modal-close]')?.addEventListener('click', closeModal);
    document.querySelector('[data-fullscreen-close]')?.addEventListener('click', closeFullscreen);
    document.querySelector('[data-fullscreen-open]')?.addEventListener('click', (event) => {
        openFullscreen(Number(event.currentTarget.dataset.fullscreenOpen || 0));
    });

    document.querySelectorAll('[data-fullscreen-nav]').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.stopPropagation();
            changeFsImage(Number(button.dataset.fullscreenNav));
        });
    });

    document.querySelector('[data-fullscreen-backdrop]')?.addEventListener('click', (event) => {
        if (event.target === event.currentTarget) closeFullscreen();
    });

    projectModal?.addEventListener('click', (event) => {
        if (event.target === projectModal) closeModal();
    });

    fullscreenViewer?.addEventListener('click', (event) => {
        if (event.target === fullscreenViewer) closeFullscreen();
    });
}

function initActiveNavigation() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    const setActive = (sectionId) => {
        navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${sectionId}`);
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
        });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', sendEmail);
    // Hide an old "sent"/"failed" note as soon as the visitor starts a new message.
    form.addEventListener('input', () => {
        const status = document.getElementById('contact-status');
        if (status && !status.hidden && !status.classList.contains('is-sending')) setContactStatus(null);
    });
}

// --- 4. LANGUAGE FUNCTION ---
function changeLanguage(lang) {
    localStorage.setItem('pref-lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-text').forEach(el => {
        const key = el.getAttribute('data-key');
        if (key && translations[key] && translations[key][lang]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[key][lang];
            } else {
                el.textContent = translations[key][lang];
            }
        }
    });

    document.querySelectorAll('[data-language-option]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.languageOption === lang));
    });

    ['en', 'bg', 'tr'].forEach(b => {
        const btn = document.getElementById(`btn-${b}`);
        if (btn) btn.className = b === lang ? LANGUAGE_BUTTON_ACTIVE : LANGUAGE_BUTTON_INACTIVE;
    });

    if (activeProjectId && document.getElementById('project-modal')?.classList.contains('visible')) {
        renderProjectModal(activeProjectId);
    }
}

// --- 5. DRAG AND FLIP LOGIC ---
// Every .draggable behaves like a sticker on a desk:
// - it can be moved anywhere inside its desk ([data-drag-bounds], e.g. the whole hero),
// - while held it lifts, grows a little and swings with the movement,
// - when released it is pressed down at a new slight angle, on top of the other
//   stickers on the same desk but still underneath the name and the buttons.
let isDragging = false;
let dragStartTime = 0;
const STICKER_BASE_Z = 10;
const prefersReducedDragMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function clampNumber(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// The resting angle of a sticker: its --rot value, or the rotation it currently has.
function getStickerRotation(el) {
    const rot = parseFloat(getComputedStyle(el).getPropertyValue('--rot'));
    if (!Number.isNaN(rot)) return rot;
    const transform = getComputedStyle(el).transform;
    if (!transform || transform === 'none') return 0;
    const m = new DOMMatrixReadOnly(transform);
    return Math.round(Math.atan2(m.b, m.a) * 180 / Math.PI * 10) / 10;
}

// Pick a new, natural-looking angle near the old one (never perfectly straight).
function nextStickerRotation(current) {
    let next = clampNumber(current + (Math.random() * 8 - 4), -9, 9);
    if (Math.abs(next) < 1.5) next = next < 0 ? -2 : 2;
    return Math.round(next * 10) / 10;
}

// How far (in px of its own left/top) the element may move while staying on its desk.
function getDragLimits(el, currentLeft, currentTop) {
    const desk = el.closest('[data-drag-bounds]') || el.parentElement;
    const parent = el.offsetParent || el.parentElement;
    if (!desk || !parent) return { minLeft: -Infinity, maxLeft: Infinity, minTop: -Infinity, maxTop: Infinity };

    const deskRect = desk.getBoundingClientRect();
    const parentRect = parent.getBoundingClientRect();
    const inset = Number(desk.dataset.dragInset || 8);
    const insetTop = Number(desk.dataset.dragInsetTop || inset);
    const insetBottom = Number(desk.dataset.dragInsetBottom || inset);

    // Position of the element inside its offset parent, without transforms.
    const x = el.offsetLeft + parent.clientLeft;
    const y = el.offsetTop + parent.clientTop;

    const minX = deskRect.left - parentRect.left + inset;
    const maxX = deskRect.right - parentRect.left - inset - el.offsetWidth;
    const minY = deskRect.top - parentRect.top + insetTop;
    const maxY = deskRect.bottom - parentRect.top - insetBottom - el.offsetHeight;

    return {
        minLeft: currentLeft + (minX - x),
        maxLeft: currentLeft + Math.max(maxX, minX) - x,
        minTop: currentTop + (minY - y),
        maxTop: currentTop + Math.max(maxY, minY) - y,
    };
}

// The last sticker touched goes on top of the others on the same desk.
// z-indexes stay small (10, 11, 12…), so the hero name and buttons always stay above.
function bringStickerToFront(el) {
    const desk = el.parentElement;
    if (!desk) return;
    const stickers = Array.from(desk.children).filter(c => c.classList.contains('draggable'));
    stickers.forEach(c => {
        if (!c.dataset.stackOrder) {
            const z = parseInt(getComputedStyle(c).zIndex, 10);
            c.dataset.stackOrder = Number.isNaN(z) ? String(STICKER_BASE_Z) : String(z);
        }
    });
    stickers
        .filter(c => c !== el)
        .sort((a, b) => Number(a.dataset.stackOrder) - Number(b.dataset.stackOrder))
        .concat(el)
        .forEach((c, i) => {
            c.dataset.stackOrder = String(STICKER_BASE_Z + i);
            c.style.zIndex = c.dataset.stackOrder;
        });
}

function makeDraggable(el) {
    let dragStartX = 0, dragStartY = 0;
    let initialLeft = 0, initialTop = 0;
    let limits = null;
    let restRotation = 0;
    let swing = 0;
    let lastX = 0;
    let pendingFlipCard = null;

    el.addEventListener('pointerdown', startDrag);

    function startDrag(event) {
        if (!event.isPrimary || event.button > 0 || event.target.closest('a, button, input, textarea, select')) return;
        event.preventDefault();
        pendingFlipCard = event.target.closest('[data-flip-card]');
        dragStartX = lastX = event.clientX;
        dragStartY = event.clientY;
        initDrag();
        el.setPointerCapture(event.pointerId);
        el.addEventListener('pointermove', elementDrag);
        el.addEventListener('pointerup', closeDragElement);
        el.addEventListener('pointercancel', closeDragElement);
    }

    function initDrag() {
        isDragging = false;
        dragStartTime = Date.now();
        restRotation = getStickerRotation(el);
        swing = 0;

        const style = getComputedStyle(el);
        if (style.position === 'absolute' || style.position === 'fixed') {
            // Hero stickers are placed with top/left/right/bottom percentages.
            // Pin them to their current pixel spot with only left/top, otherwise
            // left + right together stretch the sticker into a huge invisible box.
            initialLeft = el.offsetLeft;
            initialTop = el.offsetTop;
        } else {
            if (style.position === 'static') el.style.position = 'relative';
            initialLeft = parseFloat(style.left) || 0;
            initialTop = parseFloat(style.top) || 0;
        }
        el.style.left = initialLeft + 'px';
        el.style.top = initialTop + 'px';
        el.style.right = 'auto';
        el.style.bottom = 'auto';

        el.style.animation = 'none';
        el.style.setProperty('--rot', restRotation + 'deg');
        limits = getDragLimits(el, initialLeft, initialTop);
        bringStickerToFront(el);
        el.dataset.dragged = 'true';
    }

    function lift() {
        el.classList.add('drag-active');
        el.style.transition = prefersReducedDragMotion ? 'none' : 'transform 0.15s ease-out';
        applyHeldTransform();
    }

    function applyHeldTransform() {
        const angle = prefersReducedDragMotion ? restRotation : restRotation + swing;
        el.style.transform = `rotate(${angle}deg) scale(1.05)`;
    }

    function elementDrag(event) {
        event.preventDefault();
        // Ignore the few pixels of finger jitter in a tap, so a tap still flips the card.
        if (!isDragging && Math.hypot(event.clientX - dragStartX, event.clientY - dragStartY) < 5) return;
        if (!isDragging) {
            isDragging = true;
            lift();
        }

        // Swing a little in the direction of movement, like paper held at one corner.
        swing = clampNumber(swing * 0.7 + (event.clientX - lastX) * 0.5, -12, 12);
        lastX = event.clientX;
        applyHeldTransform();

        const nextLeft = clampNumber(initialLeft + event.clientX - dragStartX, limits.minLeft, limits.maxLeft);
        const nextTop = clampNumber(initialTop + event.clientY - dragStartY, limits.minTop, limits.maxTop);
        el.style.left = nextLeft + 'px';
        el.style.top = nextTop + 'px';
    }

    function closeDragElement(event) {
        if (event?.pointerId && el.hasPointerCapture(event.pointerId)) {
            el.releasePointerCapture(event.pointerId);
        }
        el.removeEventListener('pointermove', elementDrag);
        el.removeEventListener('pointerup', closeDragElement);
        el.removeEventListener('pointercancel', closeDragElement);

        if (isDragging) {
            // Press the sticker down at a new slight angle, with a small bounce.
            const settled = nextStickerRotation(restRotation);
            el.style.setProperty('--rot', settled + 'deg');
            el.style.transition = prefersReducedDragMotion ? 'none' : 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
            el.style.transform = `rotate(${settled}deg)`;
        } else {
            el.style.transform = `rotate(${restRotation}deg)`;
        }
        el.classList.remove('drag-active');

        // pointercancel = the browser took over (e.g. the visitor scrolled the page): not a tap.
        if (event?.type !== 'pointercancel' && !isDragging && pendingFlipCard) {
            flipCard(pendingFlipCard);
        }

        pendingFlipCard = null;

        if (isDragging && (Date.now() - dragStartTime > 150)) {
            setTimeout(() => isDragging = false, 50);
        } else {
            isDragging = false;
        }
    }
}

// Keep moved stickers on their desk when the window is resized.
window.addEventListener('resize', () => {
    document.querySelectorAll('.draggable[data-dragged]').forEach((el) => {
        const left = parseFloat(el.style.left) || 0;
        const top = parseFloat(el.style.top) || 0;
        const limits = getDragLimits(el, left, top);
        el.style.left = clampNumber(left, limits.minLeft, limits.maxLeft) + 'px';
        el.style.top = clampNumber(top, limits.minTop, limits.maxTop) + 'px';
    });
});

function flipCard(cardElement) {
    if (isDragging) return;
    cardElement.classList.toggle('is-flipped');
}

// --- 6. MODALS & FS VIEWER LOGIC ---
let fsImages = []; // [{ src, caption? }] — the main image first, then the gallery
let fsCurrentIndex = 0;

// The popup shows at most this many gallery tiles; a bigger gallery ends with a "+N more" tile
// and the rest is browsed in the fullscreen viewer.
const GALLERY_PREVIEW_TILES = 6;

// Each project screenshot exists in three sizes: "-sm" (gallery thumbnail),
// "-md" (popup preview) and the plain file (fullscreen viewer).
function imageVariant(src, size) {
    return src.replace(/\.webp$/, `-${size}.webp`);
}

// A gallery entry is either a path or { src, caption: { en, bg, tr } }.
function toShot(item) {
    return typeof item === 'string' ? { src: item } : item;
}

function shotCaption(shot, lang) {
    if (!shot?.caption) return '';
    return shot.caption[lang] || shot.caption.en || '';
}

function currentLanguage() {
    return localStorage.getItem('pref-lang') || 'en';
}

// Warm the cache for the neighbouring fullscreen images so the arrows feel instant.
function preloadFsNeighbours() {
    if (fsImages.length < 2) return;
    [1, -1].forEach((step) => {
        const next = fsImages[(fsCurrentIndex + step + fsImages.length) % fsImages.length];
        const img = new Image();
        img.decoding = 'async';
        img.src = next.src;
    });
}

function openModal(id) {
    if (!projectsData[id]) return;

    activeProjectId = id;
    lastFocusedElement = document.activeElement;
    renderProjectModal(id);

    const modal = document.getElementById('project-modal');
    modal.classList.remove('hidden');
    modal.classList.add('visible');
    requestAnimationFrame(() => document.getElementById('modal-content').classList.remove('scale-95'));
    document.body.classList.add('is-locked');
    document.querySelector('[data-modal-close]')?.focus();
}

function renderProjectModal(id) {
    const project = projectsData[id];
    const lang = localStorage.getItem('pref-lang') || 'en';

    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-desc').innerHTML = project.desc[lang] || project.desc.en;
    // A private repository has no link: the popup says so instead of linking to a page visitors can't open.
    const repoLink = document.getElementById('modal-link');
    repoLink.href = project.link || '#';
    repoLink.classList.toggle('hidden', !project.link);
    repoLink.classList.toggle('inline-flex', Boolean(project.link));
    const privateNote = document.getElementById('modal-private');
    if (privateNote) {
        privateNote.classList.toggle('hidden', Boolean(project.link));
        privateNote.classList.toggle('inline-flex', !project.link);
    }

    // "Live Demo" button only for projects that are hosted.
    const liveLink = document.getElementById('modal-live');
    if (liveLink) {
        liveLink.href = project.live || '#';
        liveLink.classList.toggle('hidden', !project.live);
        liveLink.classList.toggle('inline-flex', Boolean(project.live));
    }

    const modalImage = document.getElementById('modal-img');
    modalImage.src = imageVariant(project.img, 'md');
    modalImage.alt = shotCaption({ caption: project.imgCaption }, lang) || `${project.title} main preview`;
    applyImageFallback(modalImage);

    const tags = document.getElementById('modal-tags');
    tags.replaceChildren(...project.tags.map((tag) => {
        const span = document.createElement('span');
        span.className = 'px-4 py-1.5 bg-gray-200 dark:bg-gray-800 text-ink dark:text-gray-300 rounded-full text-xs font-mono font-bold';
        span.textContent = tag;
        return span;
    }));

    const workflow = document.getElementById('modal-workflow');
    const workflowData = project.workflow[lang] || project.workflow.en;
    workflow.replaceChildren(...workflowData.map((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        return li;
    }));

    const gallery = project.gallery.map(toShot);
    fsImages = [{ src: project.img, caption: project.imgCaption }, ...gallery];

    // Small galleries show every tile. A big one shows the first tiles and ends with "+N more",
    // which opens the fullscreen viewer where every image can be browsed with its caption.
    const fitsInPreview = gallery.length <= GALLERY_PREVIEW_TILES;
    const tileCount = fitsInPreview ? gallery.length : GALLERY_PREVIEW_TILES - 1;
    const tiles = gallery.slice(0, tileCount).map((shot, index) => createGalleryButton(shot, index + 1, project.title, lang));
    if (!fitsInPreview) {
        tiles.push(createMoreButton(gallery[tileCount], tileCount + 1, gallery.length - tileCount, project.title, lang));
    }
    document.getElementById('modal-gallery-grid').replaceChildren(...tiles);
}

function createMoreButton(shot, index, remaining, projectTitle, lang) {
    const button = createGalleryButton(shot, index, projectTitle, lang);
    const moreLabel = translations.modal_more[lang] || translations.modal_more.en;
    button.setAttribute('aria-label', `${projectTitle}: +${remaining} ${moreLabel}`);
    button.removeAttribute('title');

    const more = document.createElement('span');
    more.className = 'absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-[2px] group-hover:bg-black/80 text-white font-mono transition-colors';
    const count = document.createElement('span');
    count.className = 'text-xl sm:text-2xl font-bold leading-none';
    count.textContent = `+${remaining}`;
    const label = document.createElement('span');
    label.className = 'mt-1 text-[10px] uppercase tracking-[0.2em]';
    label.textContent = moreLabel;
    more.append(count, label);
    button.appendChild(more);
    return button;
}

function createGalleryButton(shot, index, projectTitle, lang) {
    const caption = shotCaption(shot, lang);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'h-20 sm:h-28 bg-gray-200 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden cursor-pointer group relative';
    if (caption) button.title = caption;
    button.addEventListener('click', () => openFullscreen(index));

    const image = document.createElement('img');
    image.src = imageVariant(shot.src, 'sm');
    image.dataset.fallback = 'https://placehold.co/300x200?text=Gallery';
    image.alt = caption || `${projectTitle} gallery preview ${index}`;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.className = 'w-full h-full object-cover group-hover:scale-110 transition-transform duration-500';
    applyImageFallback(image);

    const overlay = document.createElement('div');
    overlay.className = 'absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100';
    const icon = document.createElement('i');
    icon.className = 'fas fa-expand text-white text-xl';
    overlay.appendChild(icon);

    button.append(image, overlay);
    return button;
}

function closeModal() {
    document.getElementById('modal-content').classList.add('scale-95');
    const modal = document.getElementById('project-modal');
    modal.classList.remove('visible');
    setTimeout(() => modal.classList.add('hidden'), 300);
    document.body.classList.remove('is-locked');
    activeProjectId = null;
    lastFocusedElement?.focus?.();
}

function openFullscreen(index = 0) {
    if (!fsImages.length) return;
    fsCurrentIndex = index;
    showFsImage();
    const modal = document.getElementById('fs-viewer');
    modal.classList.remove('hidden');
    modal.classList.add('visible');
}

// Puts the current image in the viewer with its position ("12 / 75") and caption.
function showFsImage() {
    const shot = fsImages[fsCurrentIndex];
    if (!shot) return;
    const caption = shotCaption(shot, currentLanguage());
    const fsImg = document.getElementById('fs-img');
    fsImg.src = shot.src;
    fsImg.alt = caption || `${projectsData[activeProjectId]?.title || 'Project'} preview ${fsCurrentIndex + 1}`;

    const counter = document.getElementById('fs-counter');
    if (counter) counter.textContent = `${fsCurrentIndex + 1} / ${fsImages.length}`;
    const captionText = document.getElementById('fs-caption-text');
    if (captionText) {
        captionText.textContent = caption;
        captionText.hidden = !caption;
    }
    preloadFsNeighbours();
}

function closeFullscreen() {
    const modal = document.getElementById('fs-viewer');
    modal.classList.remove('visible');
    setTimeout(() => modal.classList.add('hidden'), 300);
}

function changeFsImage(direction) {
    fsCurrentIndex += direction;
    if (fsCurrentIndex < 0) fsCurrentIndex = fsImages.length - 1;
    if (fsCurrentIndex >= fsImages.length) fsCurrentIndex = 0;

    const fsImg = document.getElementById('fs-img');
    fsImg.style.opacity = 0;

    setTimeout(() => {
        showFsImage();
        fsImg.style.opacity = 1;
    }, 150);
}

// On phones and tablets a horizontal swipe moves to the next or previous image.
function initFullscreenSwipe() {
    const viewer = document.getElementById('fs-viewer');
    if (!viewer) return;
    let startX = null;
    let startY = 0;

    viewer.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 1) {
            startX = null;
            return;
        }
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
    }, { passive: true });

    viewer.addEventListener('touchend', (event) => {
        if (startX === null) return;
        const dx = event.changedTouches[0].clientX - startX;
        const dy = event.changedTouches[0].clientY - startY;
        startX = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) changeFsImage(dx < 0 ? 1 : -1);
    }, { passive: true });
}

document.addEventListener('keydown', (e) => {
    const fsViewer = document.getElementById('fs-viewer');
    if (fsViewer.classList.contains('visible')) {
        if (e.key === 'Escape') closeFullscreen();
        if (e.key === 'ArrowRight') changeFsImage(1);
        if (e.key === 'ArrowLeft') changeFsImage(-1);
    } else {
        const projectModal = document.getElementById('project-modal');
        if (projectModal.classList.contains('visible') && e.key === 'Escape') {
            closeModal();
        }
    }
});

function loadScriptOnce(src) {
    if (loadedScriptPromises.has(src)) return loadedScriptPromises.get(src);

    const promise = new Promise((resolve, reject) => {
        const existingScript = document.querySelector(`script[src="${src}"]`);
        if (existingScript) {
            existingScript.addEventListener('load', resolve, { once: true });
            existingScript.addEventListener('error', reject, { once: true });
            return;
        }

        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });

    loadedScriptPromises.set(src, promise);
    return promise;
}

// --- 7. CONTACT FORM (Web3Forms → Gmail) ---

// Status line under the Send button: always visible feedback, even if the popup library is blocked.
function setContactStatus(state, text) {
    const status = document.getElementById('contact-status');
    if (!status) return;
    const icons = { sending: 'fas fa-spinner fa-spin', success: 'fas fa-circle-check', error: 'fas fa-circle-exclamation' };
    status.className = `form-status is-${state}`;
    status.hidden = !state;
    status.replaceChildren();
    if (!state) return;
    const icon = document.createElement('i');
    icon.className = icons[state];
    icon.setAttribute('aria-hidden', 'true');
    const span = document.createElement('span');
    span.textContent = text;
    status.append(icon, span);
}

async function sendEmail(event) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const lang = localStorage.getItem('pref-lang') || 'en';
    const t = (key) => translations[key][lang] || translations[key].en;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnContent = submitBtn.innerHTML;

    const formData = new FormData(form);
    const name = String(formData.get('from_name') || '').trim();
    const email = String(formData.get('from_email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const showSuccess = () => {
        form.reset();
        setContactStatus('success', t('contact_status_sent'));
        showAlert({ title: t('alert_success_title'), text: t('alert_success_msg'), icon: 'success' });
    };

    // Hidden spam trap: people never see it, bots fill it in. Pretend it worked and send nothing.
    if (String(formData.get('website') || '')) {
        showSuccess();
        return;
    }

    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${t('contact_sending')}`;
    submitBtn.disabled = true;
    setContactStatus('sending', t('contact_status_sending'));

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), CONTACT_FORM.timeoutMs);

    try {
        const response = await fetch(CONTACT_FORM.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                access_key: CONTACT_FORM.accessKey,
                subject: `Portfolio message from ${name}`,
                from_name: 'Sema Cakir — Portfolio',
                name,
                email,      // Web3Forms sets this as the reply-to address
                message
            }),
            signal: controller.signal
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok || result.success !== true) {
            throw new Error(result.message || `HTTP ${response.status}`);
        }

        showSuccess();
    } catch (error) {
        console.error('Contact form:', error);
        setContactStatus('error', t('alert_error_msg'));
        showAlert({ title: t('alert_error_title'), text: t('alert_error_msg'), icon: 'error' });
    } finally {
        clearTimeout(timeout);
        submitBtn.innerHTML = originalBtnContent;
        submitBtn.disabled = false;
    }
}

async function showAlert({ title, text, icon }) {
    const isDark = document.documentElement.classList.contains('dark');

    try {
        if (!window.Swal) await loadScriptOnce(EXTERNAL_SCRIPTS.sweetalert);
    } catch (error) {
        console.error(error);
        window.alert(`${title}\n${text}`);
        return;
    }

    Swal.fire({
        title,
        text,
        icon,
        confirmButtonColor: '#2563eb',
        background: isDark ? '#1C1C1C' : '#fcfcfc',
        color: isDark ? '#E5E7EB' : '#1A1A1A',
        customClass: { popup: 'font-mono' }
    });
}
