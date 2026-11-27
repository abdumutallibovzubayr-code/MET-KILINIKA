/**
 * ============================================================================
 * MEDLIFE INTERNATIONAL CLINIC - ASOSIY JAVASCRIPT & KONFIGURATSIYA FAYLI
 * ============================================================================
 * Barcha matnli ma'lumotlar, manzil, shifokorlar va xizmatlarni quyidagi
 * CLINIC_CONFIG obyektidan osonlik bilan tahrirlashingiz mumkin.
 * Eslatma: Saytda haqiqiy bo'lmagan ma'lumotlar o'rniga namuna qiymatlar ishlatilgan.
 */

const CLINIC_CONFIG = {
    // 1. Asosiy klinika ma'lumotlari (Namuna)
    clinicName: "[MedLife Klinikasi]",
    clinicTagline: "[Xalqaro Tibbiyot Markazi]",
    foundedYear: "[2010-yil]",
    
    // 2. Manzil va Aloqa ma'lumotlari (Namuna)
    regionCity: "[Namuna viloyati, Namuna shahri, Namuna tumani]",
    shortAddress: "[Namuna shahar, Tibbiyot ko'chasi, 1-uy]",
    fullAddress: "[Tibbiyot ko‘chasi, 1-uy (Namuna manzil)]",
    landmark: "[Markaziy istirohat bog‘i ro‘parasi / Namuna metro bekati yonida]",
    phoneDisplay: "[+998 (00) 000-00-00]",
    secondaryPhone: "[Qo‘shimcha: +998 (00) 000-00-01]",
    phoneHref: "tel:+998000000000",
    email: "[info@namuna-klinika.uz]",
    emailHref: "mailto:info@namuna-klinika.uz",
    workHours: "[Dush–Yak: 24/7 Shoshilinch | Qabul: 08:00 – 20:00]",
    
    // 3. Ijtimoiy tarmoqlar va Xarita havolalari
    telegramHandle: "[@namuna_klinika_bot]",
    telegramUrl: "https://t.me/",
    instagramUrl: "https://instagram.com/",
    facebookUrl: "https://facebook.com/",
    mapViewUrl: "https://maps.google.com/?q=41.311151,69.279737",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=41.311151,69.279737",

    // 4. Tibbiy Xizmatlar (12 ta yo'nalish)
    services: [
        {
            id: "kardiologiya",
            title: "Kardiologiya",
            icon: "fa-heart-pulse",
            image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Yurak-qon tomir tizimi kasalliklarini zamonaviy EKG, ExoKG va Xolter usullarida tekshirish.",
            fullDesc: "Kardiologiya bo‘limida arterial gipertoniya, yurak ishemik kasalligi, aritmiya va yurak yetishmovchiligini zamonaviy xalqaro standartlar asosida tashxislash va davolash ishlari olib boriladi."
        },
        {
            id: "nevrologiya",
            title: "Nevrologiya",
            icon: "fa-brain",
            image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Asab tizimi, umurtqa pog‘onasi kasalliklari, bosh og‘rig‘i va uyqu buzilishlarini davolash.",
            fullDesc: "Tajribali nevrologlarimiz osteoxondroz, churra, migren, nevritlar va insultdan keyingi neyroreabilitatsiya bo‘yicha kompleks muolajalarni amalga oshiradilar."
        },
        {
            id: "stomatologiya",
            title: "Stomatologiya",
            icon: "fa-tooth",
            image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Og‘riqsiz tish davolash, estetik restavratsiya, implantologiya va ortodontiya xizmatlari.",
            fullDesc: "Zamonaviy stomatologik uskunalar va 3D rentgen nazorati ostida tishlarni davolash, protezlash va bolalar stomatologiyasi xizmatlari ko‘rsatiladi."
        },
        {
            id: "pediatriya",
            title: "Pediatriya",
            icon: "fa-baby",
            image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Chaqaloqlik davridan boshlab o‘smirlik davrigacha bolalar salomatligini kompleks nazorat qilish.",
            fullDesc: "Pediatriya markazida bolalarning o‘sish va rivojlanish ko‘rsatkichlari nazorat qilinadi, allergik va infeksion kasalliklar xavfsiz usullarda davolanadi."
        },
        {
            id: "ginekologiya",
            title: "Ginekologiya",
            icon: "fa-person-pregnant",
            image: "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Ayollar salomatligi, homiladorlikni rejalashtirish va zamonaviy kolposkopik diagnostika.",
            fullDesc: "Ginekologiya bo‘limida ayollar reproduktiv salomatligini saqlash, gormonal muvozanatni tiklash va zamonaviy kam invaziv muolajalar bajariladi."
        },
        {
            id: "jarrohlik",
            title: "Jarrohlik",
            icon: "fa-scalpel-line-dashed",
            image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Laparoskopik va kam invaziv jarrohlik amaliyotlari hamda operatsiyadan keyingi parvarish.",
            fullDesc: "Zamonaviy operatsion bloklarimizda umumiy va laparoskopik jarrohlik amaliyotlari yuqori xavfsizlik va tezkor tiklanish protokollari asosida o‘tkaziladi."
        },
        {
            id: "oftalmologiya",
            title: "Oftalmologiya",
            icon: "fa-eye",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Ko‘rish o‘tkirligini tekshirish, ko‘z tubi diagnostikasi va ko‘z kasalliklarini davolash.",
            fullDesc: "Kompyuterlashgan diagnostika uskunalari yordamida miopiya, gipermetropiya, katarakta va glaukoma kasalliklari erta bosqichda aniqlanadi."
        },
        {
            id: "urologiya",
            title: "Urologiya",
            icon: "fa-kidneys",
            image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Buyrak va siydik chiqarish yo‘llari kasalliklarini zamonaviy usullarda tashxislash va davolash.",
            fullDesc: "Urologik kasalliklarni UZI, laboratoriya va endoskopik usullarda tekshirish hamda samarali konservativ va jarrohlik davolash."
        },
        {
            id: "laboratoriya",
            title: "Laboratoriya",
            icon: "fa-flask-vial",
            image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=700&q=80",
            shortDesc: "300 dan ortiq turdagi biokimyoviy, klinik, gormonal va PSR tahlillarni tezkor bajarish.",
            fullDesc: "Yopiq turdagi avtomatik analizatorlar inson omili xatoligini bartaraf etadi va tahlil natijalarini qisqa vaqt ichida aniq taqdim etadi."
        },
        {
            id: "diagnostika",
            title: "Diagnostika",
            icon: "fa-stethoscope",
            image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=700&q=80",
            shortDesc: "To‘liq tibbiy Check-up dasturlari va funksional diagnostika tekshiruvlari.",
            fullDesc: "Erkaklar, ayollar va bolalar uchun maxsus ishlab chiqilgan Check-up paketlari orqali bir kun ichida to‘liq tibbiy ko‘rikdan o‘tish imkoniyati."
        },
        {
            id: "mrt-uzi",
            title: "MRT va UZI",
            icon: "fa-x-ray",
            image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Yuqori aniqlikdagi magnit-rezonans tomografiya va ekspert darajadagi ultratovush tekshiruvi.",
            fullDesc: "Bosh miya, umurtqa pog‘onasi, bo‘g‘imlar va ichki a'zolarning yuqori aniqlikdagi tasviriy diagnostikasi."
        },
        {
            id: "terapiya",
            title: "Terapiya",
            icon: "fa-user-doctor",
            image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=700&q=80",
            shortDesc: "Ichki kasalliklar diagnostikasi, birlamchi tibbiy maslahat va kunduzgi statsionar.",
            fullDesc: "Terapevt shifokorlar bemorning umumiy holatini baholab, zarur tahlillar va tor mutaxassislar ko‘rigiga yo‘naltiradi."
        }
    ],

    // 5. Shifokorlar ro'yxati (Namuna ma'lumotlar)
    doctors: [
        {
            id: 1,
            name: "[Dr. Sardor Rahimov — Namuna]",
            specialty: "Kardiolog shifokor",
            experience: "14 yil tajriba",
            degree: "Oliy toifali shifokor",
            bio: "Yurak-qon tomir kasalliklarini zamonaviy tashxislash va davolash bo‘yicha mutaxassis.",
            schedule: "Dush – Shan: 09:00 – 16:00",
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            name: "[Dr. Malika Karimova — Namuna]",
            specialty: "Nevrolog shifokor",
            experience: "11 yil tajriba",
            degree: "Tibbiyot fanlari nomzodi",
            bio: "Asab tizimi kasalliklari va neyroreabilitatsiya yo‘nalishida ko‘p yillik tajribaga ega.",
            schedule: "Dush – Jum: 10:00 – 17:00",
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            name: "[Dr. Javohir Tursunov — Namuna]",
            specialty: "Jarroh shifokor",
            experience: "16 yil tajriba",
            degree: "Oliy toifali jarroh",
            bio: "Kam invaziv va laparoskopik jarrohlik amaliyotlari bo‘yicha yetakchi mutaxassis.",
            schedule: "Sesh – Shan: 08:30 – 15:30",
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 4,
            name: "[Dr. Nilufar Alimova — Namuna]",
            specialty: "Pediatr shifokor",
            experience: "9 yil tajriba",
            degree: "Birinchi toifali shifokor",
            bio: "Bolalar salomatligi, emlash va profilaktik ko‘riklar bo‘yicha tajribali pediatr.",
            schedule: "Dush – Shan: 09:00 – 16:00",
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 5,
            name: "[Dr. Rustam Qodirov — Namuna]",
            specialty: "MRT va UZI mutaxassisi",
            experience: "12 yil tajriba",
            degree: "Oliy toifali radiolog",
            bio: "Nurli diagnostika va murakkab klinik holatlarni tasviriy tahlil qilish mutaxassisi.",
            schedule: "Dush – Yak: 08:00 – 18:00",
            image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80"
        }
    ],

    // 6. Galereya rasmlari (6 ta toifa)
    gallery: [
        {
            category: "Tashqi ko‘rinish",
            title: "Klinika asosiy binosi va kirish qismi",
            image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80"
        },
        {
            category: "Ichki dizayn",
            title: "Zamonaviy kutish zali va ro‘yxatxona",
            image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80"
        },
        {
            category: "Shifokorlar faoliyati",
            title: "Mutaxassislar konsiliumi va bemor ko‘rigi",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80"
        },
        {
            category: "Zamonaviy uskunalar",
            title: "Yuqori aniqlikdagi diagnostika apparatlari",
            image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80"
        },
        {
            category: "Bemorlar xonalari",
            title: "Barcha qulayliklarga ega shinam statsionar palata",
            image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=1000&q=80"
        },
        {
            category: "Laboratoriya",
            title: "Avtomatlashtirilgan klinik-diagnostik laboratoriya",
            image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80"
        }
    ],

    // 7. Bemorlar fikrlari (Namuna matnlar)
    testimonials: [
        {
            name: "[Azizbek M. — Namuna fikr]",
            role: "Kardiologiya bo‘limi bemori",
            rating: 5,
            text: "Klinikadagi tartib, shifokorlarning e'tibori va diagnostika tezligi juda yoqdi. Barcha tahlillarni bir joyda ortiqcha navbatlarsiz topshirdim.",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
        },
        {
            name: "[Dilnoza R. — Namuna fikr]",
            role: "Pediatriya bo‘limi mijozi",
            rating: 5,
            text: "Farzandimni ko‘rikka olib kelgan edim. Xonalar juda toza va yorug‘, shifokorlar esa bolalar bilan juda muloyim munosabatda bo‘lishadi.",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"
        },
        {
            name: "[Jahongir K. — Namuna fikr]",
            role: "Diagnostika markazi bemori",
            rating: 5,
            text: "MRT tekshiruvidan o‘tdim. Zamonaviy uskunalar va mutaxassisning batafsil tushuntirishi tufayli muammoga aniq yechim topdik.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
        },
        {
            name: "[Madina S. — Namuna fikr]",
            role: "Terapiya bo‘limi bemori",
            rating: 5,
            text: "Onlayn qabulga yozilish juda qulay ekan. Belgilangan vaqtda kirdim va shifokor tomonidan barcha savollarimga aniq javob oldim.",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
        }
    ],

    // 8. Yangiliklar va tibbiy maqolalar
    news: [
        {
            id: 1,
            title: "Yurak salomatligini saqlash uchun 5 ta muhim kundalik odat",
            date: "18 Noyabr, 2026",
            category: "Kardiologiya maslahati",
            image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
            excerpt: "Muntazam jismoniy faollik, to‘g‘ri ovqatlanish va yillik profilaktik EKG tekshiruvlari yurak-qon tomir kasalliklarining oldini oladi.",
            content: "Yurak-qon tomir kasalliklari dunyo bo‘yicha eng keng tarqalgan muammolardan biridir. Kardiologlarimiz kuniga kamida 30 daqiqa piyoda yurish, tuz va yog‘li mahsulotlarni me'yorida iste'mol qilish, uyqu rejimiga rioya qilish hamda yiliga bir marta profilaktik ko‘rikdan o‘tishni tavsiya etadilar."
        },
        {
            id: 2,
            title: "Klinikamizda yangi avlod raqamli UZI diagnostika tizimi ishga tushirildi",
            date: "10 Noyabr, 2026",
            category: "Klinika yangiligi",
            image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=800&q=80",
            excerpt: "Yangi ekspert sinfidagi ultratovush skanerlari ichki a'zolar va qon tomirlarni yanada yuqori aniqlikda tekshirish imkonini beradi.",
            content: "Bemorlarimizga yanada aniq va tezkor tashxis qo‘yish maqsadida nurli diagnostika bo‘limimiz eng so‘nggi avlod raqamli ultratovush tizimi bilan jihozlandi. Ushbu uskuna kichik o‘zgarishlarni ham erta bosqichda aniqlash imkonini yaratadi."
        },
        {
            id: 3,
            title: "Mavsumiy shamollash va immunitetni mustahkamlash bo‘yicha tavsiyalar",
            date: "02 Noyabr, 2026",
            category: "Terapiya va profilaktika",
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
            excerpt: "Kuz-qish mavsumida organizmning himoya kuchlarini qo‘llab-quvvatlash va vitaminlar muvozanatini saqlash usullari.",
            content: "Mavsum o‘zgarishi davrida shifokor tavsiyasisiz antibiotiklar qabul qilish mumkin emas. Immunitetni tabiiy ravishda mustahkamlash uchun yetarli suv ichish, xonalarni tez-tez shamollatish va zarur hollarda D vitamini darajasini laboratoriya orqali tekshirtirish muhimdir."
        }
    ]
};

/**
 * ============================================================================
 * DOM YUKLANGANDAN SO'NG ISHGA TUSHUVCHI FUNKSIYALAR
 * ============================================================================
 */
$(document).ready(function () {
    // 1. Konfiguratsiya ma'lumotlarini sahifaga tatbiq etish
    applyClinicConfig();

    // 2. Dinamik bo'limlarni generatsiya qilish
    renderServices();
    renderDoctors();
    renderGallery();
    renderTestimonials();
    renderNews();
    populateFormSelects();

    // 3. Owl Carousel 2 sliderlarini ishga tushirish
    initCarousels();

    // 4. Qabulga yozilish formasi va validatsiya
    initAppointmentForm();

    // 5. Modal va Lightbox hodisalarini sozlash
    initModalsAndLightbox();

    // 6. Scroll effektlari, Navbar va Statistik hisoblagichlar
    initScrollFeatures();
});

// Preloader yopilishi
$(window).on('load', function () {
    setTimeout(function () {
        $('#preloader').addClass('hidden');
    }, 350);
});

/**
 * CLINIC_CONFIG obyektidagi matn va havolalarni HTML elementlarga joylashtirish
 */
function applyClinicConfig() {
    $('[data-config]').each(function () {
        const key = $(this).data('config');
        if (CLINIC_CONFIG[key]) {
            $(this).text(CLINIC_CONFIG[key]);
        }
    });

    $('[data-config-href]').each(function () {
        const key = $(this).data('config-href');
        if (CLINIC_CONFIG[key]) {
            $(this).attr('href', CLINIC_CONFIG[key]);
        }
    });

    $('#currentYear').text(new Date().getFullYear());
}

/**
 * 6. Tibbiy xizmatlar kartochkalarini yaratish
 */
function renderServices() {
    const container = $('#servicesContainer');
    let html = '';

    CLINIC_CONFIG.services.forEach(service => {
        html += `
            <div class="item h-100 py-2">
                <div class="service-card">
                    <div class="service-img-wrap">
                        <img src="${service.image}" alt="${service.title}" loading="lazy">
                        <div class="service-icon-badge">
                            <i class="fa-solid ${service.icon}"></i>
                        </div>
                    </div>
                    <div class="service-body">
                        <div>
                            <h5 class="fw-bold text-dark mb-2">${service.title}</h5>
                            <p class="text-muted small mb-3">${service.shortDesc}</p>
                        </div>
                        <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                            <button type="button" class="btn btn-link text-primary fw-semibold text-decoration-none p-0 small view-service-btn" data-id="${service.id}">
                                Batafsil <i class="fa-solid fa-arrow-right ms-1"></i>
                            </button>
                            <a href="#appointment" class="btn btn-sm btn-outline-teal rounded-pill px-3 book-service-btn" data-service="${service.title}">
                                Yozilish
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.html(html);
}

/**
 * 7. Shifokorlar kartochkalarini yaratish
 */
function renderDoctors() {
    const container = $('#doctorsContainer');
    let html = '';

    CLINIC_CONFIG.doctors.forEach(doc => {
        html += `
            <div class="item h-100 py-2">
                <div class="doctor-card d-flex flex-column justify-content-between">
                    <div>
                        <div class="doctor-img-box">
                            <img src="${doc.image}" alt="${doc.name}" loading="lazy">
                            <span class="doctor-exp-badge">
                                <i class="fa-solid fa-briefcase-medical me-1 text-info"></i>${doc.experience}
                            </span>
                        </div>
                        <div class="p-4 pb-2">
                            <span class="badge bg-primary-subtle text-primary mb-2">${doc.specialty}</span>
                            <h5 class="fw-bold text-dark mb-1">${doc.name}</h5>
                            <p class="text-teal small fw-semibold mb-2">${doc.degree}</p>
                            <p class="text-muted small mb-3">${doc.bio}</p>
                        </div>
                    </div>
                    <div class="px-4 pb-4">
                        <div class="p-2 rounded-3 bg-soft-gray small text-dark mb-3">
                            <i class="fa-regular fa-clock text-primary me-1"></i> <strong>Qabul:</strong> ${doc.schedule}
                        </div>
                        <a href="#appointment" class="btn btn-primary w-100 rounded-pill btn-sm py-2 book-doctor-btn" data-doctor="${doc.name}" data-specialty="${doc.specialty}">
                            <i class="fa-regular fa-calendar-check me-1"></i> Qabulga yozilish
                        </a>
                    </div>
                </div>
            </div>
        `;
    });

    container.html(html);
}

/**
 * 9. Galereya elementlarini yaratish
 */
function renderGallery() {
    const container = $('#galleryContainer');
    let html = '';

    CLINIC_CONFIG.gallery.forEach((item, index) => {
        html += `
            <div class="item py-2">
                <div class="gallery-item" data-index="${index}">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="gallery-overlay">
                        <span class="badge bg-primary mb-1 align-self-start">${item.category}</span>
                        <h6 class="fw-bold mb-1">${item.title}</h6>
                        <small class="text-white-75"><i class="fa-solid fa-magnifying-glass-plus me-1"></i>Kattalashtirish</small>
                    </div>
                </div>
            </div>
        `;
    });

    container.html(html);
}

/**
 * 11. Bemorlar fikrlarini yaratish
 */
function renderTestimonials() {
    const container = $('#testimonialsContainer');
    let html = '';

    CLINIC_CONFIG.testimonials.forEach(item => {
        let starsHtml = '';
        for (let i = 0; i < item.rating; i++) {
            starsHtml += '<i class="fa-solid fa-star text-warning"></i> ';
        }

        html += `
            <div class="item h-100 py-2">
                <div class="testimonial-card d-flex flex-column justify-content-between">
                    <div>
                        <i class="fa-solid fa-quote-right quote-icon"></i>
                        <div class="mb-3">${starsHtml}</div>
                        <p class="text-dark small fst-italic mb-4">"${item.text}"</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 pt-3 border-top">
                        <img src="${item.avatar}" alt="${item.name}" class="testimonial-avatar" loading="lazy">
                        <div>
                            <h6 class="fw-bold text-dark mb-0 small">${item.name}</h6>
                            <small class="text-muted x-small">${item.role}</small>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.html(html);
}

/**
 * 13. Yangiliklar va maqolalarni yaratish
 */
function renderNews() {
    const container = $('#newsContainer');
    let html = '';

    CLINIC_CONFIG.news.forEach(article => {
        html += `
            <div class="col-md-6 col-lg-4">
                <article class="news-card">
                    <img src="${article.image}" alt="${article.title}" class="news-img" loading="lazy">
                    <div class="p-4 flex-grow-1 d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex justify-content-between align-items-center small text-muted mb-2">
                                <span class="badge bg-teal-subtle text-teal">${article.category}</span>
                                <span><i class="fa-regular fa-calendar me-1"></i>${article.date}</span>
                            </div>
                            <h5 class="fw-bold text-dark mb-2">${article.title}</h5>
                            <p class="text-muted small mb-3">${article.excerpt}</p>
                        </div>
                        <div class="pt-2 border-top">
                            <button type="button" class="btn btn-link text-primary fw-semibold text-decoration-none p-0 small read-news-btn" data-id="${article.id}">
                                Batafsil o‘qish <i class="fa-solid fa-arrow-right ms-1"></i>
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        `;
    });

    container.html(html);
}

/**
 * Formadagi Select menyularni xizmatlar va shifokorlar bilan to'ldirish
 */
function populateFormSelects() {
    const serviceSelect = $('#serviceSelect');
    const doctorSelect = $('#doctorSelect');

    CLINIC_CONFIG.services.forEach(srv => {
        serviceSelect.append(`<option value="${srv.title}">${srv.title}</option>`);
    });

    CLINIC_CONFIG.doctors.forEach(doc => {
        doctorSelect.append(`<option value="${doc.name}">${doc.name} (${doc.specialty})</option>`);
    });

    // Bugungi sanani minimal sana sifatida o'rnatish
    const today = new Date().toISOString().split('T')[0];
    $('#appointmentDate').attr('min', today);
}

/**
 * 10. Owl Carousel 2 Sliderlarini ishga tushirish
 */
function initCarousels() {
    // 1. Hero Banner Carousel
    $('.hero-carousel').owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        nav: true,
        dots: true,
        smartSpeed: 800,
        navText: ['<i class="fa-solid fa-chevron-left"></i>', '<i class="fa-solid fa-chevron-right"></i>']
    });

    // 2. Xizmatlar Carousel
    $('.services-carousel').owlCarousel({
        loop: true,
        margin: 24,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4500,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        }
    });

    // 3. Shifokorlar Carousel
    $('.doctors-carousel').owlCarousel({
        loop: true,
        margin: 24,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        }
    });

    // 4. Galereya Carousel
    $('.gallery-carousel').owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4000,
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            992: { items: 3 }
        }
    });

    // 5. Bemorlar Fikrlari Carousel
    $('.testimonials-carousel').owlCarousel({
        loop: true,
        margin: 24,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5500,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1200: { items: 3 }
        }
    });
}

/**
 * 12. Qabulga yozilish formasi validatsiyasi va Demo yuborish
 */
function initAppointmentForm() {
    // Kartochkalardan bosilganda formani avtomatik tanlash
    $(document).on('click', '.book-service-btn', function () {
        const srv = $(this).data('service');
        $('#serviceSelect').val(srv);
    });

    $(document).on('click', '.book-doctor-btn', function () {
        const doc = $(this).data('doctor');
        $('#doctorSelect').val(doc);
    });

    // Forma yuborilishi
    $('#appointmentForm').on('submit', function (e) {
        e.preventDefault();

        const nameInput = $('#patientName');
        const phoneInput = $('#patientPhone');
        const serviceInput = $('#serviceSelect');
        const doctorInput = $('#doctorSelect');
        const dateInput = $('#appointmentDate');
        const timeInput = $('#appointmentTime');
        const noteInput = $('#patientNote');

        let isValid = true;

        // Ism tekshiruvi
        if (nameInput.val().trim().length < 3) {
            nameInput.addClass('is-invalid');
            isValid = false;
        } else {
            nameInput.removeClass('is-invalid').addClass('is-valid');
        }

        // Telefon raqam tekshiruvi (kamida 9 ta raqam)
        const digitsOnly = phoneInput.val().replace(/\D/g, '');
        if (digitsOnly.length < 9) {
            phoneInput.addClass('is-invalid');
            isValid = false;
        } else {
            phoneInput.removeClass('is-invalid').addClass('is-valid');
        }

        // Select va sana tekshiruvi
        [serviceInput, doctorInput, dateInput, timeInput].forEach(field => {
            if (!field.val()) {
                field.addClass('is-invalid');
                isValid = false;
            } else {
                field.removeClass('is-invalid').addClass('is-valid');
            }
        });

        if (!isValid) {
            return;
        }

        // Muvaffaqiyatli demo tasdiqlash xabari
        const summaryHtml = `
            <strong>Bemor:</strong> ${escapeHtml(nameInput.val().trim())}<br>
            <strong>Telefon:</strong> ${escapeHtml(phoneInput.val().trim())}<br>
            <strong>Yo‘nalish:</strong> ${escapeHtml(serviceInput.val())} — <strong>Shifokor:</strong> ${escapeHtml(doctorInput.val())}<br>
            <strong>Sana va vaqt:</strong> ${escapeHtml(dateInput.val())}, soat ${escapeHtml(timeInput.val())}
            ${noteInput.val().trim() ? `<br><strong>Izoh:</strong> ${escapeHtml(noteInput.val().trim())}` : ''}
        `;

        $('#appointmentSummaryText').html(summaryHtml);
        $('#appointmentForm').addClass('d-none');
        $('#appointmentSuccess').removeClass('d-none');
    });

    // Yangi ariza yuborish tugmasi
    $('#resetAppointmentBtn').on('click', function () {
        $('#appointmentForm')[0].reset();
        $('#appointmentForm .form-control, #appointmentForm .form-select').removeClass('is-valid is-invalid');
        $('#appointmentSuccess').addClass('d-none');
        $('#appointmentForm').removeClass('d-none');
    });
}

/**
 * Batafsil Modal va Galereya Lightbox funksiyalari
 */
function initModalsAndLightbox() {
    const detailModal = new bootstrap.Modal(document.getElementById('detailModal'));
    const lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
    let currentGalleryIndex = 0;

    // Xizmat "Batafsil" tugmasi
    $(document).on('click', '.view-service-btn', function () {
        const id = $(this).data('id');
        const service = CLINIC_CONFIG.services.find(s => s.id === id);
        if (!service) return;

        $('#detailModalBadge').text('Tibbiy xizmat');
        $('#detailModalImg').attr('src', service.image).attr('alt', service.title);
        $('#detailModalTitle').text(service.title);
        $('#detailModalMeta').text('Zamonaviy diagnostika va malakali shifokorlar ko‘rigi');
        $('#detailModalBody').html(`<p>${service.fullDesc}</p>`);
        $('#detailModalBookBtn').show().off('click').on('click', function () {
            $('#serviceSelect').val(service.title);
            detailModal.hide();
        });

        detailModal.show();
    });

    // Yangilik "Batafsil o'qish" tugmasi
    $(document).on('click', '.read-news-btn', function () {
        const id = $(this).data('id');
        const article = CLINIC_CONFIG.news.find(n => n.id === id);
        if (!article) return;

        $('#detailModalBadge').text(article.category);
        $('#detailModalImg').attr('src', article.image).attr('alt', article.title);
        $('#detailModalTitle').text(article.title);
        $('#detailModalMeta').html(`<i class="fa-regular fa-calendar me-1"></i> ${article.date}`);
        $('#detailModalBody').html(`<p>${article.content}</p>`);
        $('#detailModalBookBtn').hide();

        detailModal.show();
    });

    // Galereya Lightbox ochilishi
    function updateLightbox(index) {
        const total = CLINIC_CONFIG.gallery.length;
        currentGalleryIndex = (index + total) % total;
        const item = CLINIC_CONFIG.gallery[currentGalleryIndex];
        $('#lightboxImg').attr('src', item.image).attr('alt', item.title);
        $('#lightboxCaption').text(`${item.category}: ${item.title} (${currentGalleryIndex + 1}/${total})`);
    }

    $(document).on('click', '.gallery-item', function () {
        const idx = parseInt($(this).data('index'), 10);
        updateLightbox(idx);
        lightboxModal.show();
    });

    $('#lightboxPrev').on('click', function () {
        updateLightbox(currentGalleryIndex - 1);
    });

    $('#lightboxNext').on('click', function () {
        updateLightbox(currentGalleryIndex + 1);
    });
}

/**
 * Scroll effektlari, Mobil menyuni yopish va Statistik hisoblagichlar
 */
function initScrollFeatures() {
    let countersAnimated = false;

    // Mobil menyudagi havola bosilganda offcanvas menyuni yopish
    $('.mobile-nav-link').on('click', function () {
        const offcanvasEl = document.getElementById('mobileMenu');
        const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl);
        if (offcanvasInstance) {
            offcanvasInstance.hide();
        }
    });

    // Scroll hodisasi
    $(window).on('scroll', function () {
        const scrollTop = $(this).scrollTop();

        // Sticky Header soyasi
        if (scrollTop > 60) {
            $('#mainHeader').addClass('scrolled');
        } else {
            $('#mainHeader').removeClass('scrolled');
        }

        // Scroll to top tugmasi
        if (scrollTop > 400) {
            $('#scrollTopBtn').addClass('visible');
        } else {
            $('#scrollTopBtn').removeClass('visible');
        }

        // Statistik hisoblagich animatsiyasi
        const statsSection = $('.stats-wrapper');
        if (statsSection.length && !countersAnimated) {
            const sectionTop = statsSection.offset().top - $(window).height() + 80;
            if (scrollTop > sectionTop) {
                countersAnimated = true;
                $('.counter').each(function () {
                    const $this = $(this);
                    const target = parseInt($this.data('target'), 10);
                    $({ countNum: 0 }).animate(
                        { countNum: target },
                        {
                            duration: 1800,
                            easing: 'swing',
                            step: function () {
                                $this.text(Math.floor(this.countNum));
                            },
                            complete: function () {
                                $this.text(target);
                            }
                        }
                    );
                });
            }
        }
    });

    // Yuqoriga qaytish tugmasi
    $('#scrollTopBtn').on('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/**
 * XSS xavfsizligi uchun matnni ekranlash funksiyasi
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function (m) { return map[m]; });
}