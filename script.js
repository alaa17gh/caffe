/* ═══════════════════════════════════════════════
   CAFFE LEVANT — Script
   ═══════════════════════════════════════════════ */

/* ── Translations ── */
const translations = {
  en: {
    nav_about:   'About',
    nav_menu:    'Menu',
    nav_gallery: 'Gallery',
    nav_contact: 'Contact',

    hero_tagline:   'Est. 2019 · Baghdad',
    hero_sub:       'Specialty coffee, artisan pastries &amp; warm gatherings',
    hero_cta_menu:  'Explore Menu',
    hero_cta_story: 'Our Story',
    hero_scroll:    'Scroll',

    stat_years:   'Years of Service',
    stat_items:   'Menu Items',
    stat_origins: 'Coffee Origins',
    stat_guests:  'Happy Guests',

    about_label: 'Our Story',
    about_title: 'A Love Letter to <em>Coffee</em>',
    about_body:  'Born in the heart of Baghdad, Caffe Levant was founded on a simple belief: that a great cup of coffee can transform an ordinary moment into something extraordinary. We source beans from the finest farms across Ethiopia, Colombia, and Yemen, roasting each batch in-house to unlock layers of flavour you never knew existed.',
    about_badge: 'Best Café 2024',
    about_cta:   'Visit Us',

    about_feat1_title: 'Ethically Sourced',
    about_feat1_sub:   'Farm-to-cup traceability',
    about_feat2_title: 'In-House Roasting',
    about_feat2_sub:   'Fresh every morning',
    about_feat3_title: 'Expert Baristas',
    about_feat3_sub:   'SCA certified team',

    menu_label: 'What We Serve',
    menu_title: 'Our <em>Menu</em>',
    tab_coffee: 'Coffee',
    tab_cold:   'Cold Drinks',
    tab_food:   'Food',
    tab_sweets: 'Sweets',

    item_espresso_name: 'Signature Espresso',
    item_espresso_desc: 'Double shot, rich crema, notes of dark chocolate &amp; hazelnut',
    item_espresso_tag:  'Bestseller',
    item_latte_name:    'Rose Latte',
    item_latte_desc:    'Silky steamed milk, rose water, cardamom, oat milk available',
    item_latte_tag:     'New',
    item_pour_name:     'Pour Over V60',
    item_pour_desc:     'Single origin, guest roast changes weekly, brewed to order',
    item_turkish_name:  'Turkish Coffee',
    item_turkish_desc:  'Traditional copper pot, cardamom-spiced, served with lokum',
    item_turkish_tag:   'Signature',
    item_flat_name:     'Flat White',
    item_flat_desc:     'Ristretto base, velvety micro-foam, perfect ratio every time',
    item_cortado_name:  'Levant Cortado',
    item_cortado_desc:  'Equal parts espresso &amp; warm milk, hint of orange blossom',
    item_cortado_tag:   "Chef's Pick",

    item_coldbrew_name:  'Cold Brew',
    item_coldbrew_desc:  '18-hour steep, smooth, low-acid, served over granite ice',
    item_matcha_name:    'Iced Matcha Latte',
    item_matcha_desc:    'Ceremonial grade matcha, oat milk, hint of vanilla syrup',
    item_matcha_tag:     'Popular',
    item_lemonade_name:  'Mint Lemonade',
    item_lemonade_desc:  'Fresh squeezed lemons, garden mint, cane sugar, sparkling',

    item_avo_name:       'Avo Toast',
    item_avo_desc:       "Sourdough, smashed avo, poached egg, za'atar oil, chili flakes",
    item_shakshuka_name: 'Levant Shakshuka',
    item_shakshuka_desc: 'Spiced tomato sauce, eggs, labneh, warm pita bread',
    item_shakshuka_tag:  'Brunch Fav',
    item_panini_name:    'Halloumi Panini',
    item_panini_desc:    'Grilled halloumi, sun-dried tomato, pesto, rocket, ciabatta',

    item_knafeh_name:    'Knafeh Cheesecake',
    item_knafeh_desc:    'Fusion dessert, crispy kataifi, cream cheese, orange blossom syrup',
    item_knafeh_tag:     'Iconic',
    item_croissant_name: 'Pistachio Croissant',
    item_croissant_desc: 'Laminated dough, pistachio cream, crushed pistachios, baked fresh daily',
    item_tiramisu_name:  'Espresso Tiramisu',
    item_tiramisu_desc:  'House espresso soaked ladyfingers, mascarpone, fine cocoa',

    exp_label: 'The Experience',
    exp_title: 'More than a <em>Coffee Shop</em>',
    exp_body:  'From live acoustic sessions on weekends to curated coffee workshops, Caffe Levant is a living space where culture, conversation and craft come together.',

    exp_music_title: 'Live Music',
    exp_music_sub:   'Every Friday &amp; Saturday evening',
    exp_brew_title:  'Brew Workshops',
    exp_brew_sub:    'Monthly hands-on sessions',
    exp_book_title:  'Book Corner',
    exp_book_sub:    'Browse, borrow or swap',
    exp_art_title:   'Art Exhibitions',
    exp_art_sub:     'Rotating local artist showcases',

    gallery_label: 'Gallery',
    gallery_title: 'Inside <em>Caffe Levant</em>',
    gi_1: 'Our Space',
    gi_2: 'Latte Art',
    gi_3: 'Roasting',
    gi_4: 'Pastries',
    gi_5: 'The Team',
    gi_6: 'Evenings',

    testi_label:  'Guest Reviews',
    testi_title:  'What People <em>Say</em>',
    testi_1_text: "The rose latte is something else. I've been to cafés in Paris, Tokyo and Berlin — Caffe Levant holds its own against every single one of them.",
    testi_1_role: 'Food Blogger',
    testi_2_text: 'The knafeh cheesecake is a stroke of genius. I order it every single visit and it never disappoints. The ambience is equally stunning.',
    testi_2_role: 'Architect',
    testi_3_text: 'I bring all my clients here for morning meetings. The coffee is world-class and the vibe is sophisticated without being pretentious.',
    testi_3_role: 'Business Consultant',
    testi_4_text: 'The Friday evening acoustic sets are magical. Great music, great coffee, great company. It\'s become my weekly ritual.',
    testi_4_role: 'Musician',

    contact_label:       'Find Us',
    contact_title:       'Come Visit <em>Us</em>',
    contact_addr_label:  'Address',
    contact_addr_val:    '12 Al-Rasheed Street, Baghdad, Iraq',
    contact_hours_label: 'Hours',
    contact_hours_val:   'Sat – Fri: 7:00 AM – 11:00 PM',
    contact_phone_label: 'Phone',
    contact_email_label: 'Email',

    form_title:         'Get in Touch',
    form_name_label:    'Name',
    form_email_label:   'Email',
    form_subject_label: 'Subject',
    form_message_label: 'Message',
    form_err_name:      'Please enter your name',
    form_err_email:     'Please enter a valid email',
    form_err_message:   'Please enter a message',
    form_success:       "Message sent — we'll be in touch soon.",
    form_submit:        'Send',

    footer_brand:       'Specialty coffee &amp; artisan café in the heart of Baghdad.',
    footer_links_title: 'Quick Links',
    footer_hours_title: 'Opening Hours',
    footer_hours_val:   'Sat – Fri · 7AM – 11PM',
    footer_copyright:   '© 2026 Caffe Levant. All rights reserved.',
  },

  ar: {
    nav_about:   'عن المكان',
    nav_menu:    'القائمة',
    nav_gallery: 'المعرض',
    nav_contact: 'تواصل معنا',

    hero_tagline:   'تأسس 2019 · بغداد',
    hero_sub:       'قهوة مختصة، حلويات حرفية وأجواء دافئة',
    hero_cta_menu:  'استكشف القائمة',
    hero_cta_story: 'قصتنا',
    hero_scroll:    'مرّر',

    stat_years:   'سنوات من الخدمة',
    stat_items:   'صنف في القائمة',
    stat_origins: 'مصدر للبن',
    stat_guests:  'ضيف سعيد',

    about_label: 'قصتنا',
    about_title: 'رسالة حب إلى <em>القهوة</em>',
    about_body:  'وُلد كافيه ليفانت في قلب بغداد، انطلاقاً من إيمان بسيط: أن فنجاناً رائعاً من القهوة يحوّل اللحظة العادية إلى شيء استثنائي. نستقطب حبوبنا من أفضل مزارع إثيوبيا وكولومبيا واليمن، ونحمّص كل دفعة بأنفسنا لنكشف طبقات من النكهات التي لم تعرفها من قبل.',
    about_badge: 'أفضل مقهى 2024',
    about_cta:   'زرنا',

    about_feat1_title: 'مصادر أخلاقية',
    about_feat1_sub:   'تتبع من المزرعة إلى الفنجان',
    about_feat2_title: 'تحميص داخلي',
    about_feat2_sub:   'طازج كل صباح',
    about_feat3_title: 'باريستا متخصصون',
    about_feat3_sub:   'فريق معتمد من SCA',

    menu_label: 'ما نقدمه',
    menu_title: 'قائمتنا <em>المميزة</em>',
    tab_coffee: 'القهوة',
    tab_cold:   'مشروبات باردة',
    tab_food:   'طعام',
    tab_sweets: 'حلويات',

    item_espresso_name: 'إسبريسو كافيه ليفانت',
    item_espresso_desc: 'شوت مزدوج، كريما غنية، نكهات شوكولاتة داكنة وبندق',
    item_espresso_tag:  'الأكثر مبيعاً',
    item_latte_name:    'لاتيه الورد',
    item_latte_desc:    'حليب مبخر حريري، ماء ورد، هيل، يتوفر بحليب الشوفان',
    item_latte_tag:     'جديد',
    item_pour_name:     'بور أوفر V60',
    item_pour_desc:     'أصل واحد، قهوة الضيف تتغير أسبوعياً، تُحضَّر عند الطلب',
    item_turkish_name:  'قهوة تركية',
    item_turkish_desc:  'إبريق نحاسي تقليدي، متبّلة بالهيل، تُقدّم مع اللقوم',
    item_turkish_tag:   'توقيع المقهى',
    item_flat_name:     'فلات وايت',
    item_flat_desc:     'قاعدة ريستريتو، رغوة مخملية دقيقة، نسبة مثالية في كل مرة',
    item_cortado_name:  'كورتادو ليفانت',
    item_cortado_desc:  'إسبريسو وحليب دافئ بنسب متساوية، لمسة ماء الزهر',
    item_cortado_tag:   'اختيار الشيف',

    item_coldbrew_name:  'كولد برو',
    item_coldbrew_desc:  'تخمير 18 ساعة، ناعم ومنخفض الحموضة، يُقدّم على ثلج الجرانيت',
    item_matcha_name:    'لاتيه ماتشا بالثلج',
    item_matcha_desc:    'ماتشا درجة احتفالية، حليب شوفان، لمسة فانيليا',
    item_matcha_tag:     'الأكثر طلباً',
    item_lemonade_name:  'ليمونادة بالنعنع',
    item_lemonade_desc:  'ليمون طازج، نعنع، سكر قصب، مياه فوارة',

    item_avo_name:       'توست الأفوكادو',
    item_avo_desc:       'خبز العجين المخمر، أفوكادو مهروس، بيض مسلوق، زيت الزعتر، فلفل حار',
    item_shakshuka_name: 'شكشوكة ليفانت',
    item_shakshuka_desc: 'صلصة طماطم متبلة، بيض، لبنة، خبز بيتا دافئ',
    item_shakshuka_tag:  'المفضلة على الإفطار',
    item_panini_name:    'بانيني الحلومي',
    item_panini_desc:    'حلومي مشوي، طماطم مجففة، بيستو، جرجير، خبز تشيابتا',

    item_knafeh_name:    'تشيزكيك الكنافة',
    item_knafeh_desc:    'حلوى فيوجن، كناف مقرمش، جبنة كريمية، شراب ماء الزهر',
    item_knafeh_tag:     'الأيقوني',
    item_croissant_name: 'كرواسان الفستق',
    item_croissant_desc: 'عجينة متعددة الطبقات، كريمة فستق، فستق محروش، يُخبز طازجاً يومياً',
    item_tiramisu_name:  'تيراميسو الإسبريسو',
    item_tiramisu_desc:  'أصابع الليدي المنقوعة بإسبريسو منزلي، ماسكاربوني، كاكاو ناعم',

    exp_label: 'التجربة',
    exp_title: 'أكثر من مجرد <em>مقهى</em>',
    exp_body:  'من الجلسات الموسيقية الحية في نهاية الأسبوع إلى ورش القهوة المنتقاة، كافيه ليفانت فضاء حيّ يلتقي فيه الثقافة والحوار والإبداع.',

    exp_music_title: 'موسيقى حية',
    exp_music_sub:   'كل جمعة وسبت مساءً',
    exp_brew_title:  'ورش التحضير',
    exp_brew_sub:    'جلسات تفاعلية شهرية',
    exp_book_title:  'ركن الكتب',
    exp_book_sub:    'تصفح أو استعر أو تبادل',
    exp_art_title:   'معارض فنية',
    exp_art_sub:     'عروض دورية لفنانين محليين',

    gallery_label: 'المعرض',
    gallery_title: 'داخل <em>كافيه ليفانت</em>',
    gi_1: 'مساحتنا',
    gi_2: 'فن اللاتيه',
    gi_3: 'التحميص',
    gi_4: 'المعجنات',
    gi_5: 'الفريق',
    gi_6: 'الأمسيات',

    testi_label:  'آراء الضيوف',
    testi_title:  'ماذا يقول <em>الناس</em>',
    testi_1_text: 'لاتيه الورد شيء من آخر الدنيا. زرت مقاهي في باريس وطوكيو وبرلين — وكافيه ليفانت يقف ندّاً لكل واحد منها.',
    testi_1_role: 'مدوّنة طعام',
    testi_2_text: 'تشيزكيك الكنافة ابتكار عبقري. أطلبه في كل زيارة ولا يخيّب أبداً. الأجواء بنفس الروعة.',
    testi_2_role: 'مهندس معماري',
    testi_3_text: 'أصطحب كل عملائي هنا في اجتماعات الصباح. القهوة بمستوى عالمي والأجواء راقية دون تكلّف.',
    testi_3_role: 'مستشارة أعمال',
    testi_4_text: 'الجلسات الموسيقية مساء الجمعة سحر خاص. موسيقى رائعة وقهوة رائعة ورفقة رائعة. أصبحت طقسي الأسبوعي.',
    testi_4_role: 'موسيقي',

    contact_label:       'ابحث عنا',
    contact_title:       'تفضل <em>بزيارتنا</em>',
    contact_addr_label:  'العنوان',
    contact_addr_val:    'شارع الرشيد 12، بغداد، العراق',
    contact_hours_label: 'ساعات العمل',
    contact_hours_val:   'السبت – الجمعة: 7:00 ص – 11:00 م',
    contact_phone_label: 'الهاتف',
    contact_email_label: 'البريد الإلكتروني',

    form_title:         'تواصل معنا',
    form_name_label:    'الاسم',
    form_email_label:   'البريد الإلكتروني',
    form_subject_label: 'الموضوع',
    form_message_label: 'الرسالة',
    form_err_name:      'يرجى إدخال اسمك',
    form_err_email:     'يرجى إدخال بريد إلكتروني صحيح',
    form_err_message:   'يرجى إدخال رسالة',
    form_success:       'تم الإرسال — سنتواصل معك قريباً.',
    form_submit:        'إرسال',

    footer_brand:       'قهوة مختصة ومقهى حرفي في قلب بغداد.',
    footer_links_title: 'روابط سريعة',
    footer_hours_title: 'ساعات العمل',
    footer_hours_val:   'السبت – الجمعة · 7 ص – 11 م',
    footer_copyright:   '© 2026 كافيه ليفانت. جميع الحقوق محفوظة.',
  },
};

/* ── Language ── */
let currentLang = 'en';

function applyLang(lang) {
  currentLang = lang;
  const isAr = lang === 'ar';

  document.documentElement.lang = lang;
  document.documentElement.dir  = isAr ? 'rtl' : 'ltr';
  document.body.classList.toggle('ar', isAr);
  document.body.classList.toggle('en', !isAr);

  document.querySelector('.lang-label').textContent = isAr ? 'EN' : 'عربي';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key  = el.dataset.i18n;
    const text = translations[lang]?.[key];
    if (text !== undefined) el.innerHTML = text;
  });

  localStorage.setItem('caffe-lang', lang);
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  applyLang(currentLang === 'en' ? 'ar' : 'en');
});

/* ── Loader ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('loaded');
  }, 1800);

  const saved = localStorage.getItem('caffe-lang');
  applyLang(saved || 'en');
});

/* ── Navbar scroll behaviour ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

/* ── Hamburger / mobile menu ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ── Back to top ── */
document.getElementById('back-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Menu tabs ── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    const panel = document.getElementById('tab-' + tab);
    if (panel) {
      panel.classList.add('active');
      panel.querySelectorAll('.reveal-up').forEach(el => {
        el.classList.remove('revealed');
        requestAnimationFrame(() => el.classList.add('revealed'));
      });
    }
  });
});

/* ── Counter animation ── */
function animateCount(el, target, duration = 1600) {
  let start = null;
  const isLarge = target >= 1000;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(eased * target);
    el.textContent = isLarge ? current.toLocaleString() : current;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = isLarge ? target.toLocaleString() : target;
  };
  requestAnimationFrame(step);
}

/* ── Intersection Observer for reveals + counters ── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => revealObs.observe(el));

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl  = entry.target.querySelector('.stat-num');
      const target = parseInt(numEl.dataset.target, 10);
      animateCount(numEl, target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-card').forEach(el => counterObs.observe(el));

/* ── Testimonials slider ── */
const track     = document.getElementById('testi-track');
const dotsWrap  = document.getElementById('testi-dots');
const cards     = track ? Array.from(track.querySelectorAll('.testi-card')) : [];
let   current   = 0;
let   autoTimer = null;

if (cards.length) {
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Review ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  document.getElementById('testi-prev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('testi-next').addEventListener('click', () => goTo(current + 1));

  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) goTo(current + (delta > 0 ? 1 : -1));
  });

  resetAuto();
}

/* ── Contact form ── */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'f-name',    check: v => v.trim().length > 1 },
      { id: 'f-email',   check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: 'f-message', check: v => v.trim().length > 5 },
    ];

    fields.forEach(({ id, check }) => {
      const el  = document.getElementById(id);
      const grp = el.closest('.form-group');
      const ok  = check(el.value);
      grp.classList.toggle('error', !ok);
      if (!ok) valid = false;
    });

    if (!valid) return;

    const btn = form.querySelector('[type="submit"]');
    btn.disabled      = true;
    btn.style.opacity = '.6';

    setTimeout(() => {
      form.querySelectorAll('input, textarea').forEach(el => el.value = '');
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
      form.querySelector('.form-success').classList.remove('hidden');
      btn.disabled      = false;
      btn.style.opacity = '';
      setTimeout(() => form.querySelector('.form-success').classList.add('hidden'), 5000);
    }, 900);
  });

  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => el.closest('.form-group').classList.remove('error'));
  });
}

/* ── Active nav link on scroll ── */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a, .mobile-menu a');

const navObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active-nav'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active-nav');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObs.observe(s));

/* ── Parallax hero BG ── */
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (!heroBg) return;
  const y = window.scrollY;
  if (y < window.innerHeight) {
    heroBg.style.transform = `scale(1.08) translateY(${y * 0.25}px)`;
  }
}, { passive: true });
