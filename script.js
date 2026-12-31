/* ============================================================
   KÖZ & DUMAN — INTERACTIVE RESTAURANT EXPERIENCE
   ============================================================ */

(() => {
    "use strict";

    const PHONE_WA = "905551234567";
    const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80";
    const CART_STORAGE_KEY = "koz_duman_cart_v1";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const categoryLabels = {
        burgerler: "Burgerler",
        "tavuk-wrap": "Tavuk & Wrap",
        atistirmaliklar: "Atıştırmalıklar",
        "icecek-tatli": "İçecek & Tatlı"
    };

    const tagLabels = {
        chef: { text: "Şefin Seçimi", cls: "tag-chef" },
        popular: { text: "Favori", cls: "tag-popular" },
        spicy: { text: "Acılı", cls: "tag-spicy" },
        veg: { text: "Vejetaryen", cls: "tag-veg" }
    };

    const EXTRAS = [
        { id: "cheddar", name: "Ekstra Cheddar", price: 35 },
        { id: "karamelize", name: "Karamelize Soğan", price: 25 },
        { id: "kaburga", name: "Füme Dana Kaburga", price: 55 },
        { id: "kozsos", name: "Tütsülenmiş Köz Sos", price: 20 },
        { id: "truf", name: "Trüf Mayonez", price: 30 },
        { id: "jalapeno", name: "Turşu Jalapeno", price: 20 }
    ];

    const menuItems = [
        // === BURGERLER ===
        {
            id: 1, category: "burgerler", name: "Klasik Köz Burger", price: 240,
            time: "12 Dk", mins: 12, cal: "620 kcal", calNum: 620,
            allergens: "Gluten, Süt, Hardal", tags: ["popular"], customizable: true,
            desc: "140 gr günlük dana köfte, olgun cheddar peyniri, karamelize soğan, çıtır turşu ve özel köz sos.",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 2, category: "burgerler", name: "Double Smash Burger", price: 310,
            time: "14 Dk", mins: 14, cal: "790 kcal", calNum: 790,
            allergens: "Gluten, Süt, Yumurta", tags: ["chef", "popular"], customizable: true,
            signatureNote: "260°C dökümde incecik mühürlenen çift dana köfte, akışkan double cheddar ve çıtır soğan dengesi.",
            desc: "Çift kat çıtır kenarlı dana smash köfte, double cheddar, çıtır soğan ve ev yapımı burger sos.",
            image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 3, category: "burgerler", name: "BBQ Bacon Burger", price: 330,
            time: "15 Dk", mins: 15, cal: "820 kcal", calNum: 820,
            allergens: "Gluten, Süt, Soya", tags: ["chef"], customizable: true,
            signatureNote: "Odun ateşinde tütsülenmiş dana kaburga şeritleri, çıtır soğan halkası ve yoğun barbekü glaze.",
            desc: "160 gr köfte, füme dana kaburga, cheddar, çıtır soğan halkası ve tütsülenmiş barbekü sos.",
            image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 4, category: "burgerler", name: "Truffle Mushroom Burger", price: 345,
            time: "15 Dk", mins: 15, cal: "740 kcal", calNum: 740,
            allergens: "Gluten, Süt, Yumurta", tags: ["chef", "popular"], customizable: true,
            signatureNote: "Tereyağında sotelenmiş taze kestane mantarı, siyah trüf aromalı mayonez ve taze yabani roka.",
            desc: "Sote kestane mantarı, eritilmiş mozzarella, trüf yağlı mayonez ve taze roka eşliğinde.",
            image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 5, category: "burgerler", name: "Acılı Mexican Burger", price: 275,
            time: "13 Dk", mins: 13, cal: "690 kcal", calNum: 690,
            allergens: "Gluten, Süt, Yumurta", tags: ["spicy"], customizable: true,
            desc: "Jalapeno biberi, sıcak cheddar sos, çıtır nacho parçaları ve acı sriracha mayo.",
            image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
        },

        // === TAVUK & WRAP ===
        {
            id: 6, category: "tavuk-wrap", name: "Crispy Chicken Burger", price: 220,
            time: "12 Dk", mins: 12, cal: "580 kcal", calNum: 580,
            allergens: "Gluten, Süt, Hardal", tags: ["popular"], customizable: true,
            desc: "Buttermilk marine baharatlı çıtır tavuk fileto, marul, turşu ve ev yapımı ballı hardal sos.",
            image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 7, category: "tavuk-wrap", name: "Acılı Buffalo Tavuk Wrap", price: 235,
            time: "10 Dk", mins: 10, cal: "540 kcal", calNum: 540,
            allergens: "Gluten, Süt", tags: ["spicy"], customizable: true,
            desc: "Buffalo soslu çıtır tavuk parçaları, kıvırcık marul, domates ve serinletici ranch sos.",
            image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 8, category: "tavuk-wrap", name: "Izgara Tavuk Wrap", price: 230,
            time: "11 Dk", mins: 11, cal: "510 kcal", calNum: 510,
            allergens: "Gluten, Süt", tags: [], customizable: true,
            desc: "Kekikli ızgara tavuk dilimleri, közlenmiş renkli biberler, mısır ve eritilmiş cheddar.",
            image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 9, category: "tavuk-wrap", name: "6'lı Çıtır Kanat", price: 210,
            time: "14 Dk", mins: 14, cal: "620 kcal", calNum: 620,
            allergens: "Gluten, Soya", tags: ["spicy", "popular"], customizable: true,
            desc: "Özel baharat karışımıyla marine edilmiş, dışı çıtır içi sulu 6 adet sıcak tavuk kanat.",
            image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 10, category: "tavuk-wrap", name: "5'li Tenders Kova", price: 195,
            time: "10 Dk", mins: 10, cal: "560 kcal", calNum: 560,
            allergens: "Gluten, Yumurta", tags: [], customizable: true,
            desc: "Sadece tavuk göğsünden hazırlanan 5 adet çıtır tenders, 2 özel dip sos ile birlikte.",
            image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80"
        },

        // === ATIŞTIRMALIKLAR ===
        {
            id: 11, category: "atistirmaliklar", name: "Klasik Parmak Patates", price: 95,
            time: "7 Dk", mins: 7, cal: "380 kcal", calNum: 380,
            allergens: "Yok (Çapraz bulaşma riski)", tags: ["veg", "popular"], customizable: true,
            desc: "Altın sarısı çıtır patates kızartması, deniz tuzu ve imza baharat karışımıyla.",
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 12, category: "atistirmaliklar", name: "Cheddar & Bacon Patates", price: 145,
            time: "9 Dk", mins: 9, cal: "590 kcal", calNum: 590,
            allergens: "Süt", tags: ["popular", "chef"], customizable: true,
            desc: "Sıcak cheddar sos, çıtır füme dana kaburga parçaları ve taze soğanla büyük boy patates.",
            image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 13, category: "atistirmaliklar", name: "8'li Soğan Halkası", price: 90,
            time: "7 Dk", mins: 7, cal: "340 kcal", calNum: 340,
            allergens: "Gluten", tags: ["veg"], customizable: true,
            desc: "Altın renginde kızarmış çıtır soğan halkaları, tütsülenmiş barbekü dip sos ile.",
            image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 14, category: "atistirmaliklar", name: "6'lı Mozzarella Sticks", price: 135,
            time: "8 Dk", mins: 8, cal: "460 kcal", calNum: 460,
            allergens: "Gluten, Süt", tags: ["veg"], customizable: true,
            desc: "İçi uzayan sıcak mozzarella peynir çubukları, tatlı acı dip sos eşliğinde.",
            image: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 15, category: "atistirmaliklar", name: "Paylaşım Tabağı (Combo)", price: 260,
            time: "12 Dk", mins: 12, cal: "920 kcal", calNum: 920,
            allergens: "Gluten, Süt, Yumurta", tags: ["popular"], customizable: true,
            desc: "Büyük boy patates, 4 soğan halkası, 3 mozzarella stick ve 3 çıtır tavuk tenders.",
            image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80"
        },

        // === İÇECEK & TATLI ===
        {
            id: 16, category: "icecek-tatli", name: "Kutu Kola (330 ml)", price: 55,
            time: "Hemen", mins: 2, cal: "140 kcal", calNum: 140,
            allergens: "Yok", tags: ["veg"], customizable: false,
            desc: "Buz gibi servis edilen klasik veya şekersiz seçenekleriyle.",
            image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 17, category: "icecek-tatli", name: "Ev Yapımı Limonata", price: 65,
            time: "Hemen", mins: 3, cal: "120 kcal", calNum: 120,
            allergens: "Yok", tags: ["veg", "popular"], customizable: false,
            desc: "Taze nane yaprakları ve günlük sıkım gerçek limon suyuyla ferahlatıcı içecek.",
            image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 18, category: "icecek-tatli", name: "Çikolatalı Milkshake", price: 95,
            time: "5 Dk", mins: 5, cal: "410 kcal", calNum: 410,
            allergens: "Süt", tags: ["veg"], customizable: false,
            desc: "Gerçek sütlü dondurma, yoğun Belçika çikolatası ve taze krema ile.",
            image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 19, category: "icecek-tatli", name: "Çıtır Churros (6'lı)", price: 125,
            time: "8 Dk", mins: 8, cal: "480 kcal", calNum: 480,
            allergens: "Gluten, Süt, Yumurta", tags: ["veg", "chef"], customizable: false,
            desc: "Tarçınlı şekere bulanmış sıcak churros, akışkan Belçika çikolata dip sos eşliğinde.",
            image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 20, category: "icecek-tatli", name: "Brownie & Dondurma", price: 140,
            time: "6 Dk", mins: 6, cal: "530 kcal", calNum: 530,
            allergens: "Gluten, Süt, Yumurta, Fındık", tags: ["veg", "popular"], customizable: false,
            desc: "Sıcak yoğun çikolatalı brownie üzerinde 1 top gerçek vanilyalı dondurma.",
            image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=900&q=80"
        }
    ];

    const COMBOS = [
        {
            id: 101,
            name: "Köz Tekli Menü",
            serves: "1 Kişilik",
            save: "%14 Avantaj",
            price: 345,
            oldPrice: 400,
            featured: false,
            desc: "Klasik lezzeti eksiksiz yaşamak isteyenler için dengeli tek kişilik eşleşme.",
            items: ["1x Klasik Köz Burger", "1x Klasik Parmak Patates", "1x Ev Yapımı Limonata", "Özel Köz Dip Sos"],
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 102,
            name: "İkili Smash Şöleni",
            serves: "2 Kişilik",
            save: "%15 Avantaj",
            price: 745,
            oldPrice: 880,
            featured: true,
            desc: "En çok tercih edilen imza smash burgerlerimiz ve paylaşımlık cheddar patates bir arada.",
            items: ["1x Double Smash Burger", "1x Truffle Mushroom Burger", "1x Cheddar & Bacon Patates", "2x Seçmeli İçecek (Limonata / Kola)"],
            image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80"
        },
        {
            id: 103,
            name: "Arkadaş Paylaşım Kutusu",
            serves: "3–4 Kişilik",
            save: "%16 Avantaj",
            price: 1120,
            oldPrice: 1335,
            featured: false,
            desc: "Maç geceleri ve kalabalık dost sofraları için sıcak ve doyurucu tam kutu.",
            items: ["2x Double Smash + 1x Crispy Chicken", "1x Paylaşım Tabağı (Combo)", "1x Çıtır Churros (6'lı)", "3x İçecek + 4 Özel Sos"],
            image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80"
        }
    ];

    const HERO_SLIDES = [
        {
            id: 2,
            tag: "Şefin Bugünkü Önerisi",
            title: "Double Smash Burger",
            desc: "Çift kat çıtır kenarlı dana smash, eritilmiş olgun cheddar, karamelize soğan ve tütsülenmiş köz sos.",
            price: 310
        },
        {
            id: 4,
            tag: "Gurme Favori",
            title: "Truffle Mushroom Burger",
            desc: "Tereyağında sotelenmiş kestane mantarı, siyah trüf aromalı mayonez, eritilmiş mozzarella ve yabani roka.",
            price: 345
        },
        {
            id: 3,
            tag: "Odun Ateşinde Füme",
            title: "BBQ Bacon Burger",
            desc: "160 gr günlük köfte, odun ateşinde füme dana kaburga, çıtır soğan halkası ve tütsülenmiş barbekü sos.",
            price: 330
        }
    ];

    const GUEST_REVIEWS = [
        {
            initials: "EK",
            name: "Emre Karahan",
            meta: "Double Smash Burger • Google Yorum",
            quote: "“Double Smash Burger'in kenarındaki çıtırlık ve brioche ekmeğin yumuşaklığı inanılmaz dengeli. Cheddar & bacon patates masaya sıcacık geldi, kesinlikle şehirdeki favorim.”"
        },
        {
            initials: "SD",
            name: "Selin Demirtaş",
            meta: "Truffle Mushroom • Doğrulanmış Misafir",
            quote: "“Truffle Mushroom Burger'de trüf aroması hiç abartılı değil, mantarlar taze ve sulu. Ortamın müziği, ışığı ve servis hızı fast food algısını bambaşka bir seviyeye taşıyor.”"
        },
        {
            initials: "MA",
            name: "Mert Aksoy",
            meta: "Paylaşım Kutusu • Google Yorum",
            quote: "“Arkadaş grubuyla Paylaşım Kutusu ve Ev Yapımı Limonata söyledik. Porsiyonlar çok doyurucu, özellikle kendi yaptıkları tütsülenmiş köz sosu ayrıca şişeyle satmalılar.”"
        },
        {
            initials: "ZÇ",
            name: "Zeynep Çelik",
            meta: "Crispy Chicken • Doğrulanmış Misafir",
            quote: "“Buttermilk marine tavuk gerçekten dışı çıtır içi sulu kalmış. Ballı hardal sosla uyumu harika, tatlı olarak aldığımız sıcak churros da taptaze geldi.”"
        },
        {
            initials: "BK",
            name: "Burak Kaya",
            meta: "BBQ Bacon Burger • Google Yorum",
            quote: "“Füme dana kaburga kokusu masaya geldiği an iştah açıyor. Online rezervasyonla şef barına oturduk, açık mutfakta dökümde mühürlenişini izlemek ayrı keyifliydi.”"
        },
        {
            initials: "EY",
            name: "Ece Yıldırım",
            meta: "İkili Smash Şöleni • Doğrulanmış Misafir",
            quote: "“Cuma akşamı terasta oturduk, servis 12 dakikada sıcacık geldi. Hem fiyat-performans hem de sunum kalitesi açısından Kadıköy'ün en iyilerinden biri.”"
        }
    ];

    const GALLERY_IMAGES = [
        {
            src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85",
            caption: "Sıcak Akşam Atmosferi — Köz & Duman Merkez Şube"
        },
        {
            src: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=1400&q=85",
            caption: "260°C Döküm Izgarada Mühürlenen Günlük Smash Burger"
        },
        {
            src: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=1400&q=85",
            caption: "Sıcak Cheddar Soslu ve Baharatlı Çıtır Patates"
        },
        {
            src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=85",
            caption: "Şef Barı, Açık Mutfak Enerjisi ve Dost Sofraları"
        }
    ];

    // === DOM REFERENCES ===
    const $ = (id) => document.getElementById(id);
    const preloader = $("preloader");
    const header = $("header");
    const scrollProgress = $("scrollProgress");
    const heroBg = $("heroBg");
    const scrollTopBtn = $("scrollTopBtn");

    const signatureGrid = $("signatureGrid");
    const menuGrid = $("menuGrid");
    const combosGrid = $("combosGrid");
    const noResults = $("noResults");
    const resultCount = $("resultCount");
    const searchInput = $("searchInput");
    const clearSearch = $("clearSearch");
    const sortSelect = $("sortSelect");
    const resetFiltersBtn = $("resetFiltersBtn");
    const categoryTabs = document.querySelectorAll(".tab-btn");
    const tagButtons = document.querySelectorAll(".chip-btn");
    const navLinks = document.querySelectorAll(".nav-link");

    // Mobile drawer
    const menuToggle = $("menuToggle");
    const mobileDrawer = $("mobileDrawer");
    const mobileDrawerBackdrop = $("mobileDrawerBackdrop");
    const mobileDrawerClose = $("mobileDrawerClose");

    // Product modal
    const modal = $("productModal");
    const modalClose = $("modalClose");
    const modalImg = $("modalImg");
    const modalCategory = $("modalCategory");
    const modalBadges = $("modalBadges");
    const modalTitle = $("modalTitle");
    const modalPrice = $("modalPrice");
    const modalDesc = $("modalDesc");
    const modalTime = $("modalTime");
    const modalCal = $("modalCal");
    const modalAllergens = $("modalAllergens");
    const modalExtrasWrap = $("modalExtrasWrap");
    const modalExtrasList = $("modalExtrasList");
    const modalQtyDec = $("modalQtyDec");
    const modalQtyInc = $("modalQtyInc");
    const modalQtyVal = $("modalQtyVal");
    const modalAddBtn = $("modalAddBtn");
    const modalTotalBtn = $("modalTotalBtn");
    const modalWaBtn = $("modalWaBtn");

    // Cart drawer
    const cartTrigger = $("cartTrigger");
    const cartBadge = $("cartBadge");
    const cartBackdrop = $("cartBackdrop");
    const cartDrawer = $("cartDrawer");
    const cartClose = $("cartClose");
    const cartItemsWrap = $("cartItemsWrap");
    const cartSubtitle = $("cartSubtitle");
    const cartFooter = $("cartFooter");
    const cartEstTime = $("cartEstTime");
    const cartTotalPrice = $("cartTotalPrice");
    const cartOrderNote = $("cartOrderNote");
    const cartCheckoutWa = $("cartCheckoutWa");
    const cartClearBtn = $("cartClearBtn");
    const mobileCartBar = $("mobileCartBar");
    const mobileCartCount = $("mobileCartCount");
    const mobileCartTotal = $("mobileCartTotal");

    // Lightbox
    const lightboxModal = $("lightboxModal");
    const lightboxImg = $("lightboxImg");
    const lightboxCaption = $("lightboxCaption");
    const lightboxClose = $("lightboxClose");
    const lightboxPrev = $("lightboxPrev");
    const lightboxNext = $("lightboxNext");

    // Reservation
    const reservationForm = $("reservationForm");
    const reservationSuccess = $("reservationSuccess");
    const resDateInput = $("resDate");
    const resSummaryText = $("resSummaryText");
    const resCode = $("resCode");
    const resWaConfirm = $("resWaConfirm");
    const resNewBtn = $("resNewBtn");
    const copyAddressBtn = $("copyAddressBtn");

    // Toast
    const toastContainer = $("toastContainer");

    // === STATE ===
    let currentCategory = "all";
    let currentTag = "all";
    let currentSort = "featured";
    let searchQuery = "";
    let activeModalItem = null;
    let modalQty = 1;
    let activeGalleryIdx = 0;
    let lastFocusedEl = null;

    let cart = loadCart();

    function loadCart() {
        try {
            const raw = localStorage.getItem(CART_STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch {
            // Storage unavailable
        }
    }

    function formatPrice(amount) {
        return `${amount.toLocaleString("tr-TR")} ₺`;
    }

    // === TOAST NOTIFICATIONS ===
    function showToast(message) {
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add("out");
            setTimeout(() => toast.remove(), 260);
        }, 2800);
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    // === PRELOADER (FAST & NON-BLOCKING) ===
    function dismissPreloader() {
        if (!preloader || preloader.classList.contains("hide")) return;
        preloader.classList.add("hide");
        document.body.classList.add("loaded");
    }

    if (prefersReducedMotion) {
        dismissPreloader();
    } else {
        document.addEventListener("DOMContentLoaded", () => {
            setTimeout(dismissPreloader, 420);
        });
        window.addEventListener("load", () => {
            setTimeout(dismissPreloader, 260);
        });
    }

    // === SUBTLE HERO EMBERS ===
    function initEmbers() {
        const field = $("emberField");
        if (!field || prefersReducedMotion) return;
        const count = window.innerWidth < 720 ? 10 : 20;
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < count; i++) {
            const spark = document.createElement("span");
            spark.className = "ember-spark";
            const size = (Math.random() * 3.5 + 2).toFixed(1);
            spark.style.width = `${size}px`;
            spark.style.height = `${size}px`;
            spark.style.left = `${(Math.random() * 96 + 2).toFixed(1)}%`;
            spark.style.setProperty("--drift", `${(Math.random() * 70 - 35).toFixed(0)}px`);
            spark.style.animationDuration = `${(Math.random() * 7 + 6).toFixed(1)}s`;
            spark.style.animationDelay = `${(Math.random() * 6).toFixed(1)}s`;
            fragment.appendChild(spark);
        }
        field.appendChild(fragment);
    }

    // === LIVE OPEN / CLOSED STATUS & HOURS HIGHLIGHT ===
    function updateOpenStatus() {
        const now = new Date();
        const day = now.getDay(); // 0: Paz, 6: Cmt
        const hour = now.getHours();

        // Hafta içi: 11:00 - 00:00, Hafta sonu (Cmt/Paz gecesi): 11:00 - 02:00
        // Pazar 00:00-02:00 (Cmt gecesi) ve Pazartesi 00:00-02:00 (Paz gecesi) açık kabul edilir
        const isAfterWeekendNight = (day === 0 || day === 1) && hour < 2;
        const isOpen = (hour >= 11 && hour < 24) || isAfterWeekendNight;

        const dot = $("statusDot");
        const text = $("statusText");
        const hoursTag = $("hoursStatusTag");

        if (dot && text) {
            dot.classList.toggle("closed", !isOpen);
            text.textContent = isOpen ? "Şu An Açık" : "Kapalı • 11:00";
        }
        if (hoursTag) {
            hoursTag.classList.toggle("closed", !isOpen);
            hoursTag.textContent = isOpen ? "Şu An Açık" : "11:00'de Açılır";
        }

        const isWeekend = day === 0 || day === 6;
        document.querySelectorAll(".hours-list li").forEach((li) => {
            const match = isWeekend
                ? li.dataset.dayGroup === "weekend"
                : li.dataset.dayGroup === "weekday";
            li.classList.toggle("today", match);
        });
    }

    // === SCROLL HANDLER (RAF THROTTLED) ===
    let scrollTicking = false;
    const sections = Array.from(document.querySelectorAll("section[id]"));

    function onScrollFrame() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

        if (scrollProgress) scrollProgress.style.width = `${percent}%`;
        if (header) header.classList.toggle("scrolled", scrollTop > 36);
        if (scrollTopBtn) scrollTopBtn.classList.toggle("visible", scrollTop > 480);

        if (heroBg && !prefersReducedMotion && scrollTop < window.innerHeight * 1.2) {
            heroBg.style.transform = `scale(1.06) translateY(${(scrollTop * 0.14).toFixed(1)}px)`;
        }

        // Active Nav Scrollspy
        const probeY = scrollTop + 160;
        let currentId = "";
        for (const sec of sections) {
            if (probeY >= sec.offsetTop) {
                currentId = sec.id;
            }
        }
        navLinks.forEach((link) => {
            const hrefId = link.getAttribute("href").replace("#", "");
            link.classList.toggle("active", hrefId === currentId);
        });

        scrollTicking = false;
    }

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(onScrollFrame);
            scrollTicking = true;
        }
    }, { passive: true });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    // === SCROLL REVEAL & ANIMATED STAT COUNTERS ===
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => revealObserver.observe(el));

    const statsSection = $("statsSection");
    if (statsSection && !prefersReducedMotion) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.querySelectorAll("[data-count]").forEach((el) => {
                    const target = Number(el.dataset.count);
                    const prefix = el.dataset.prefix || "";
                    const suffix = el.dataset.suffix || "";
                    const duration = 520;
                    const startVal = Math.round(target * 0.55);
                    const start = performance.now();

                    const step = (now) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const val = Math.round(startVal + eased * (target - startVal));
                        el.textContent = `${prefix}${val}${suffix}`;
                        if (progress < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                });
                counterObserver.unobserve(entry.target);
            });
        }, { threshold: 0.4 });
        counterObserver.observe(statsSection);
    }

    // === MAGNETIC BUTTONS (DESKTOP ONLY) ===
    function initMagneticButtons() {
        if (!hasFinePointer || prefersReducedMotion) return;
        document.querySelectorAll(".magnetic").forEach((btn) => {
            btn.addEventListener("mousemove", (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
                const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
                btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
            });
            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "";
            });
        });
    }

    // === RENDER SIGNATURES (5-CARD INTERACTIVE CAROUSEL) ===
    function renderSignatures() {
        const signatureIds = [2, 4, 3, 12, 19];
        const items = signatureIds
            .map((id) => menuItems.find((m) => m.id === id))
            .filter(Boolean);

        signatureGrid.innerHTML = items.map((item, idx) => `
            <article class="signature-card">
                <div class="signature-img-wrap">
                    <span class="signature-rank">0${idx + 1} • İmza Reçete</span>
                    <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" draggable="false" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                </div>
                <div class="signature-body">
                    <div class="signature-top">
                        <h3>${escapeHtml(item.name)}</h3>
                        <span class="signature-price tabular">${formatPrice(item.price)}</span>
                    </div>
                    <p class="signature-note">${escapeHtml(item.signatureNote || item.desc)}</p>
                    <div class="signature-actions">
                        <button type="button" class="btn-outline" data-inspect-id="${item.id}">İçeriği İncele</button>
                        <button type="button" class="btn-mini-add" data-quick-add="${item.id}" aria-label="${escapeHtml(item.name)} sepete ekle">
                            <span>+ Ekle</span>
                        </button>
                    </div>
                </div>
            </article>
        `).join("");
    }

    // === RENDER GUEST REVIEWS (6-CARD CAROUSEL) ===
    function renderReviews() {
        const track = $("reviewsTrack");
        if (!track) return;
        const starSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`.repeat(5);

        track.innerHTML = GUEST_REVIEWS.map((r) => `
            <article class="review-card">
                <div class="review-stars" aria-label="5 üzerinden 5 yıldız">${starSvg}</div>
                <p class="review-quote">${escapeHtml(r.quote)}</p>
                <div class="review-author">
                    <div class="author-avatar" aria-hidden="true">${escapeHtml(r.initials)}</div>
                    <div>
                        <strong>${escapeHtml(r.name)}</strong>
                        <span>${escapeHtml(r.meta)}</span>
                    </div>
                </div>
            </article>
        `).join("");
    }

    // === HERO CINEMATIC SLIDER ===
    function initHeroSlider() {
        const card = $("heroSliderCard");
        const bgSlides = document.querySelectorAll(".hero-slide");
        const body = $("heroSlideBody");
        const tagEl = $("heroSlideTag");
        const titleEl = $("heroSlideTitle");
        const descEl = $("heroSlideDesc");
        const priceEl = $("heroSlidePrice");
        const counterEl = $("heroSlideCounter");
        const addBtn = $("heroSlideAdd");
        const inspectBtn = $("heroSlideInspect");
        const dots = document.querySelectorAll("[data-hero-dot]");
        const prevBtn = $("heroPrev");
        const nextBtn = $("heroNext");
        if (!card || !bgSlides.length || !body) return;

        let idx = 0;
        let timer = null;
        let paused = false;

        function goTo(newIdx, dir = "next") {
            idx = (newIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
            const slide = HERO_SLIDES[idx];

            bgSlides.forEach((el, i) => el.classList.toggle("active", i === idx));

            // Restart directional card slide animation
            body.classList.remove("slide-next", "slide-prev");
            void body.offsetWidth;
            body.classList.add(dir === "prev" ? "slide-prev" : "slide-next");

            tagEl.textContent = slide.tag;
            titleEl.textContent = slide.title;
            descEl.textContent = slide.desc;
            priceEl.textContent = formatPrice(slide.price);
            counterEl.textContent = `0${idx + 1} / 0${HERO_SLIDES.length}`;
            addBtn.dataset.quickAdd = String(slide.id);
            inspectBtn.dataset.inspectId = String(slide.id);

            dots.forEach((dot, i) => {
                dot.classList.remove("active");
                dot.setAttribute("aria-selected", String(i === idx));
                if (i === idx) {
                    void dot.offsetWidth;
                    dot.classList.add("active");
                }
            });
        }

        function startTimer() {
            clearInterval(timer);
            if (prefersReducedMotion) return;
            timer = setInterval(() => {
                if (!paused) goTo(idx + 1, "next");
            }, 5500);
        }

        prevBtn.addEventListener("click", () => { goTo(idx - 1, "prev"); startTimer(); });
        nextBtn.addEventListener("click", () => { goTo(idx + 1, "next"); startTimer(); });
        dots.forEach((dot) => {
            dot.addEventListener("click", () => {
                const target = Number(dot.dataset.heroDot);
                goTo(target, target >= idx ? "next" : "prev");
                startTimer();
            });
        });

        card.addEventListener("mouseenter", () => { paused = true; card.classList.add("paused"); });
        card.addEventListener("mouseleave", () => { paused = false; card.classList.remove("paused"); });
        card.addEventListener("focusin", () => { paused = true; card.classList.add("paused"); });
        card.addEventListener("focusout", () => { paused = false; card.classList.remove("paused"); });

        startTimer();
    }

    // === GENERIC TOUCH/DRAG HORIZONTAL CAROUSEL ===
    function createCarousel({ viewportId, trackId, prevId, nextId, progressId, dotsId, autoplayMs = 0 }) {
        const viewport = $(viewportId);
        const track = $(trackId);
        const prevBtn = $(prevId);
        const nextBtn = $(nextId);
        const progressEl = progressId ? $(progressId) : null;
        const dotsWrap = dotsId ? $(dotsId) : null;
        if (!viewport || !track) return;

        let index = 0;
        let autoTimer = null;
        let paused = false;
        let isDragging = false;
        let startX = 0;
        let currentDelta = 0;
        let suppressClick = false;

        function getVisibleCount() {
            if (window.innerWidth <= 720) return 1;
            if (window.innerWidth <= 1180) return 2;
            return 3;
        }

        function getMaxIndex() {
            const total = track.children.length;
            return Math.max(0, total - getVisibleCount());
        }

        function getStepPx() {
            const first = track.children[0];
            if (!first) return 0;
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.gap) || 24;
            return first.getBoundingClientRect().width + gap;
        }

        function renderDots() {
            if (!dotsWrap) return;
            const max = getMaxIndex();
            dotsWrap.innerHTML = Array.from({ length: max + 1 }, (_, i) => `
                <button type="button" class="carousel-dot ${i === index ? "active" : ""}" data-dot-idx="${i}" role="tab" aria-selected="${i === index}" aria-label="Sayfa ${i + 1}"></button>
            `).join("");
        }

        function updatePosition(extraOffsetPx = 0) {
            const max = getMaxIndex();
            index = Math.max(0, Math.min(index, max));
            const step = getStepPx();
            const offset = -(index * step) + extraOffsetPx;
            track.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;

            if (progressEl) {
                const total = track.children.length || 1;
                const vis = getVisibleCount();
                const barWidth = Math.min(100, (vis / total) * 100);
                const maxShift = 100 - barWidth;
                const pct = max > 0 ? (index / max) * maxShift : 0;
                progressEl.style.width = `${barWidth}%`;
                progressEl.style.transform = `translateX(${barWidth > 0 ? (pct / barWidth) * 100 : 0}%)`;
            }

            if (dotsWrap) {
                dotsWrap.querySelectorAll(".carousel-dot").forEach((d, i) => {
                    d.classList.toggle("active", i === index);
                    d.setAttribute("aria-selected", String(i === index));
                });
            }
        }

        function stepBy(delta) {
            const max = getMaxIndex();
            if (max === 0) return;
            if (delta > 0) index = index >= max ? 0 : index + 1;
            else index = index <= 0 ? max : index - 1;
            updatePosition();
        }

        if (prevBtn) prevBtn.addEventListener("click", () => { stepBy(-1); resetAuto(); });
        if (nextBtn) nextBtn.addEventListener("click", () => { stepBy(1); resetAuto(); });

        if (dotsWrap) {
            dotsWrap.addEventListener("click", (e) => {
                const dot = e.target.closest("[data-dot-idx]");
                if (!dot) return;
                index = Number(dot.dataset.dotIdx);
                updatePosition();
                resetAuto();
            });
        }

        // Pointer drag / touch swipe
        viewport.addEventListener("pointerdown", (e) => {
            if (e.target.closest("button, a")) return;
            isDragging = true;
            suppressClick = false;
            startX = e.clientX;
            currentDelta = 0;
            viewport.classList.add("dragging");
            viewport.setPointerCapture(e.pointerId);
        });

        viewport.addEventListener("pointermove", (e) => {
            if (!isDragging) return;
            currentDelta = e.clientX - startX;
            if (Math.abs(currentDelta) > 8) suppressClick = true;
            updatePosition(currentDelta);
        });

        function endDrag() {
            if (!isDragging) return;
            isDragging = false;
            viewport.classList.remove("dragging");
            if (Math.abs(currentDelta) > 55) {
                stepBy(currentDelta < 0 ? 1 : -1);
                resetAuto();
            } else {
                updatePosition();
            }
            currentDelta = 0;
        }

        viewport.addEventListener("pointerup", endDrag);
        viewport.addEventListener("pointercancel", endDrag);
        viewport.addEventListener("click", (e) => {
            if (suppressClick) {
                e.preventDefault();
                e.stopPropagation();
                suppressClick = false;
            }
        }, true);

        function resetAuto() {
            if (!autoplayMs || prefersReducedMotion) return;
            clearInterval(autoTimer);
            autoTimer = setInterval(() => {
                if (!paused && !isDragging) stepBy(1);
            }, autoplayMs);
        }

        viewport.addEventListener("mouseenter", () => { paused = true; });
        viewport.addEventListener("mouseleave", () => { paused = false; });

        window.addEventListener("resize", () => {
            renderDots();
            updatePosition();
        });

        renderDots();
        updatePosition();
        resetAuto();
    }

    // === RENDER COMBOS ===
    function renderCombos() {
        combosGrid.innerHTML = COMBOS.map((combo) => `
            <article class="combo-card ${combo.featured ? "featured" : ""} reveal-on-scroll">
                <div class="combo-head">
                    <span class="combo-save-pill">${escapeHtml(combo.save)}</span>
                    <span class="combo-serves">${escapeHtml(combo.serves)}</span>
                </div>
                <h3>${escapeHtml(combo.name)}</h3>
                <p class="combo-desc">${escapeHtml(combo.desc)}</p>
                <ul class="combo-list">
                    ${combo.items.map((line) => `
                        <li>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span>${escapeHtml(line)}</span>
                        </li>
                    `).join("")}
                </ul>
                <div class="combo-price-row">
                    <span class="combo-price tabular">${formatPrice(combo.price)}</span>
                    <span class="combo-old-price tabular">${formatPrice(combo.oldPrice)}</span>
                </div>
                <button type="button" class="${combo.featured ? "btn-primary" : "btn-outline"}" data-add-combo="${combo.id}">
                    Menüyü Sepete Ekle
                </button>
            </article>
        `).join("");

        combosGrid.querySelectorAll(".reveal-on-scroll").forEach((el) => revealObserver.observe(el));
    }

    // === CATEGORY COUNTS & RENDER MENU ===
    function updateCategoryCounts() {
        categoryTabs.forEach((btn) => {
            const cat = btn.dataset.category;
            const count = cat === "all"
                ? menuItems.length
                : menuItems.filter((i) => i.category === cat).length;
            const base = btn.textContent.replace(/\s*\(\d+\)$/, "");
            btn.textContent = `${base} (${count})`;
        });
    }

    function renderMenu() {
        let filtered = menuItems.filter((item) => {
            const matchCat = currentCategory === "all" || item.category === currentCategory;
            const matchTag = currentTag === "all" || (item.tags && item.tags.includes(currentTag));
            const q = searchQuery;
            const matchSearch = !q ||
                item.name.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q) ||
                (categoryLabels[item.category] || "").toLowerCase().includes(q);
            return matchCat && matchTag && matchSearch;
        });

        if (currentSort === "price-asc") {
            filtered = [...filtered].sort((a, b) => a.price - b.price);
        } else if (currentSort === "price-desc") {
            filtered = [...filtered].sort((a, b) => b.price - a.price);
        } else if (currentSort === "cal-asc") {
            filtered = [...filtered].sort((a, b) => a.calNum - b.calNum);
        }

        resultCount.textContent = `${filtered.length} ürün listeleniyor`;

        if (filtered.length === 0) {
            menuGrid.innerHTML = "";
            noResults.classList.remove("hidden");
            return;
        }

        noResults.classList.add("hidden");

        menuGrid.innerHTML = filtered.map((item, idx) => {
            const badgesHtml = (item.tags || []).slice(0, 2).map((t) => {
                const info = tagLabels[t];
                return info ? `<span class="item-tag ${info.cls}">${info.text}</span>` : "";
            }).join("");

            return `
                <article class="menu-card" data-id="${item.id}" style="animation-delay: ${Math.min(idx * 35, 280)}ms">
                    <div class="card-image-wrap" data-inspect-id="${item.id}" role="button" tabindex="0" aria-label="${escapeHtml(item.name)} detaylarını incele">
                        <div class="card-badges">${badgesHtml}</div>
                        <span class="inspect-pill">İncele & Özelleştir</span>
                        <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                        <span class="price-badge tabular">${formatPrice(item.price)}</span>
                    </div>
                    <div class="card-body">
                        <button type="button" class="card-title-btn" data-inspect-id="${item.id}">${escapeHtml(item.name)}</button>
                        <p class="card-desc">${escapeHtml(item.desc)}</p>
                        <div class="card-footer">
                            <div class="card-meta-inline">
                                <span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                    ${escapeHtml(item.time)}
                                </span>
                                <span class="tabular">${escapeHtml(item.cal)}</span>
                            </div>
                            <button type="button" class="card-add-btn" data-quick-add="${item.id}" aria-label="${escapeHtml(item.name)} sepete ekle">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                <span>Ekle</span>
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        attachCardTilt();
    }

    function attachCardTilt() {
        if (!hasFinePointer || prefersReducedMotion) return;
        menuGrid.querySelectorAll(".menu-card").forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);
                const rotX = ((y / rect.height) - 0.5) * -5;
                const rotY = ((x / rect.width) - 0.5) * 5;
                card.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }

    // === GLOBAL CLICK DELEGATION FOR INSPECT & QUICK ADD ===
    document.addEventListener("click", (e) => {
        const quickAddBtn = e.target.closest("[data-quick-add]");
        if (quickAddBtn) {
            const id = Number(quickAddBtn.dataset.quickAdd);
            const item = menuItems.find((m) => m.id === id);
            if (item) {
                addToCart({
                    itemId: item.id,
                    name: item.name,
                    unitPrice: item.price,
                    image: item.image,
                    mins: item.mins,
                    extras: [],
                    qty: 1
                });
            }
            return;
        }

        const comboBtn = e.target.closest("[data-add-combo]");
        if (comboBtn) {
            const id = Number(comboBtn.dataset.addCombo);
            const combo = COMBOS.find((c) => c.id === id);
            if (combo) {
                addToCart({
                    itemId: combo.id,
                    name: combo.name,
                    unitPrice: combo.price,
                    image: combo.image,
                    mins: 16,
                    extras: [],
                    qty: 1
                });
            }
            return;
        }

        const inspectEl = e.target.closest("[data-inspect-id]");
        if (inspectEl) {
            const id = Number(inspectEl.dataset.inspectId);
            const item = menuItems.find((m) => m.id === id);
            if (item) openModal(item);
        }
    });

    document.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && e.target.matches(".card-image-wrap[data-inspect-id]")) {
            e.preventDefault();
            const id = Number(e.target.dataset.inspectId);
            const item = menuItems.find((m) => m.id === id);
            if (item) openModal(item);
        }
    });

    // === SLIDING TAB INDICATOR & MENU DIRECTIONAL SLIDE ===
    const tabIndicator = $("tabIndicator");
    let lastTabIndex = 0;

    function moveTabIndicator() {
        if (!tabIndicator) return;
        const activeBtn = document.querySelector(".tab-btn.active");
        if (!activeBtn) return;
        tabIndicator.style.width = `${activeBtn.offsetWidth}px`;
        tabIndicator.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
    }

    function triggerMenuSlide(dir) {
        if (prefersReducedMotion || !dir) return;
        menuGrid.classList.remove("slide-from-right", "slide-from-left");
        void menuGrid.offsetWidth;
        menuGrid.classList.add(dir === "left" ? "slide-from-left" : "slide-from-right");
    }

    window.addEventListener("resize", moveTabIndicator);

    // === FILTER & SEARCH LISTENERS ===
    categoryTabs.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
            const dir = idx > lastTabIndex ? "right" : (idx < lastTabIndex ? "left" : null);
            lastTabIndex = idx;
            categoryTabs.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            currentCategory = btn.dataset.category;
            moveTabIndicator();
            renderMenu();
            triggerMenuSlide(dir);
        });
    });

    tagButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            tagButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentTag = btn.dataset.tag;
            renderMenu();
        });
    });

    sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        renderMenu();
    });

    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim().toLowerCase();
        clearSearch.classList.toggle("visible", searchQuery.length > 0);
        if (searchQuery.length > 0 && currentCategory !== "all") {
            currentCategory = "all";
            lastTabIndex = 0;
            categoryTabs.forEach((b) => {
                const isAll = b.dataset.category === "all";
                b.classList.toggle("active", isAll);
                b.setAttribute("aria-selected", String(isAll));
            });
            moveTabIndicator();
        }
        renderMenu();
    });

    clearSearch.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearch.classList.remove("visible");
        searchInput.focus();
        renderMenu();
    });

    resetFiltersBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearch.classList.remove("visible");
        currentCategory = "all";
        currentTag = "all";
        currentSort = "featured";
        lastTabIndex = 0;
        sortSelect.value = "featured";
        categoryTabs.forEach((b) => {
            const isAll = b.dataset.category === "all";
            b.classList.toggle("active", isAll);
            b.setAttribute("aria-selected", String(isAll));
        });
        tagButtons.forEach((b) => b.classList.toggle("active", b.dataset.tag === "all"));
        moveTabIndicator();
        renderMenu();
    });

    // === PRODUCT QUICK-VIEW & CUSTOMIZE MODAL ===
    function getSelectedExtras() {
        return Array.from(modalExtrasList.querySelectorAll("input:checked")).map((inp) => ({
            id: inp.value,
            name: inp.dataset.name,
            price: Number(inp.dataset.price)
        }));
    }

    function updateModalTotal() {
        if (!activeModalItem) return;
        const extrasTotal = getSelectedExtras().reduce((sum, ex) => sum + ex.price, 0);
        const total = (activeModalItem.price + extrasTotal) * modalQty;
        modalTotalBtn.textContent = formatPrice(total);
        modalQtyVal.textContent = String(modalQty);
    }

    function openModal(item) {
        lastFocusedEl = document.activeElement;
        activeModalItem = item;
        modalQty = 1;

        modalImg.src = item.image;
        modalImg.onerror = () => { modalImg.src = FALLBACK_IMAGE; };
        modalImg.alt = item.name;
        modalCategory.textContent = categoryLabels[item.category] || item.category;
        modalTitle.textContent = item.name;
        modalPrice.textContent = formatPrice(item.price);
        modalDesc.textContent = item.desc;
        modalTime.textContent = item.time;
        modalCal.textContent = item.cal;
        modalAllergens.textContent = item.allergens || "Bilgi için sorunuz";

        modalBadges.innerHTML = (item.tags || []).map((t) => {
            const info = tagLabels[t];
            return info ? `<span class="item-tag ${info.cls}">${info.text}</span>` : "";
        }).join("");

        if (item.customizable) {
            modalExtrasWrap.classList.remove("hidden");
            modalExtrasList.innerHTML = EXTRAS.map((ex) => `
                <label class="extra-option">
                    <span class="extra-option-left">
                        <input type="checkbox" value="${ex.id}" data-name="${escapeHtml(ex.name)}" data-price="${ex.price}">
                        <span>${escapeHtml(ex.name)}</span>
                    </span>
                    <span class="extra-price tabular">+${ex.price} ₺</span>
                </label>
            `).join("");
        } else {
            modalExtrasWrap.classList.add("hidden");
            modalExtrasList.innerHTML = "";
        }

        modalWaBtn.href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(`Merhaba, ${item.name} (${formatPrice(item.price)}) hakkında bilgi almak istiyorum.`)}`;
        updateModalTotal();

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        modalClose.focus();
    }

    function closeModal() {
        if (!modal.classList.contains("open")) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        activeModalItem = null;
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    modalExtrasList.addEventListener("change", updateModalTotal);

    modalQtyDec.addEventListener("click", () => {
        if (modalQty > 1) {
            modalQty -= 1;
            updateModalTotal();
        }
    });

    modalQtyInc.addEventListener("click", () => {
        if (modalQty < 20) {
            modalQty += 1;
            updateModalTotal();
        }
    });

    modalAddBtn.addEventListener("click", () => {
        if (!activeModalItem) return;
        const extras = getSelectedExtras();
        const extrasCost = extras.reduce((sum, ex) => sum + ex.price, 0);
        addToCart({
            itemId: activeModalItem.id,
            name: activeModalItem.name,
            unitPrice: activeModalItem.price + extrasCost,
            image: activeModalItem.image,
            mins: activeModalItem.mins,
            extras: extras.map((e) => e.name),
            qty: modalQty
        });
        closeModal();
    });

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    // === ORDER TRAY / CART LOGIC ===
    function getCartKey(entry) {
        const extraKey = (entry.extras || []).slice().sort().join("|");
        return `${entry.itemId}__${extraKey}`;
    }

    function addToCart(entry) {
        const key = getCartKey(entry);
        const existing = cart.find((c) => c.key === key);
        if (existing) {
            existing.qty += entry.qty;
        } else {
            cart.push({ ...entry, key });
        }
        saveCart();
        renderCart();
        bumpCartBadge();
        showToast(`${entry.name} sipariş listenize eklendi.`);
    }

    function updateCartQty(key, delta) {
        const idx = cart.findIndex((c) => c.key === key);
        if (idx === -1) return;
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) {
            cart.splice(idx, 1);
        }
        saveCart();
        renderCart();
    }

    function removeCartItem(key) {
        cart = cart.filter((c) => c.key !== key);
        saveCart();
        renderCart();
    }

    function bumpCartBadge() {
        cartBadge.classList.remove("bump");
        void cartBadge.offsetWidth;
        cartBadge.classList.add("bump");
        setTimeout(() => cartBadge.classList.remove("bump"), 280);
    }

    function renderCart() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
        const maxMins = cart.reduce((max, item) => Math.max(max, item.mins || 12), 0);

        cartBadge.textContent = String(totalQty);
        cartSubtitle.textContent = `${totalQty} ürün seçildi`;
        cartTotalPrice.textContent = formatPrice(totalPrice);
        cartEstTime.textContent = totalQty > 0 ? `${Math.max(10, maxMins)}–${Math.max(15, maxMins + 5)} Dk` : "—";

        // Mobile floating cart bar
        mobileCartCount.textContent = String(totalQty);
        mobileCartTotal.textContent = formatPrice(totalPrice);
        mobileCartBar.classList.toggle("hidden", totalQty === 0);
        document.body.classList.toggle("has-cart", totalQty > 0);

        if (cart.length === 0) {
            cartFooter.classList.add("hidden");
            cartItemsWrap.innerHTML = `
                <div class="cart-empty">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    <h4>Sepetiniz henüz boş</h4>
                    <p>Menüden dilediğiniz smash burger, çıtır atıştırmalık veya komboyu ekleyerek sipariş listenizi hazırlayın.</p>
                    <button type="button" class="btn-outline" id="cartGoMenuBtn">Menüyü İncele</button>
                </div>
            `;
            const goBtn = $("cartGoMenuBtn");
            if (goBtn) {
                goBtn.addEventListener("click", () => {
                    closeCart();
                    $("menu").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
                });
            }
            return;
        }

        cartFooter.classList.remove("hidden");
        cartItemsWrap.innerHTML = cart.map((item) => `
            <div class="cart-item" data-cart-key="${escapeHtml(item.key)}">
                <img src="${item.image}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                <div>
                    <div class="cart-item-top">
                        <span class="cart-item-name">${escapeHtml(item.name)}</span>
                        <button type="button" class="cart-item-remove" data-remove-key="${escapeHtml(item.key)}" aria-label="${escapeHtml(item.name)} çıkar">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>
                        </button>
                    </div>
                    ${item.extras && item.extras.length ? `<div class="cart-item-extras">+ ${escapeHtml(item.extras.join(", "))}</div>` : ""}
                    <div class="cart-item-bottom">
                        <div class="cart-mini-qty">
                            <button type="button" data-qty-dec="${escapeHtml(item.key)}" aria-label="Azalt">−</button>
                            <span class="tabular">${item.qty}</span>
                            <button type="button" data-qty-inc="${escapeHtml(item.key)}" aria-label="Artır">+</button>
                        </div>
                        <span class="cart-item-price tabular">${formatPrice(item.unitPrice * item.qty)}</span>
                    </div>
                </div>
            </div>
        `).join("");
    }

    cartItemsWrap.addEventListener("click", (e) => {
        const dec = e.target.closest("[data-qty-dec]");
        if (dec) { updateCartQty(dec.dataset.qtyDec, -1); return; }
        const inc = e.target.closest("[data-qty-inc]");
        if (inc) { updateCartQty(inc.dataset.qtyInc, 1); return; }
        const rem = e.target.closest("[data-remove-key]");
        if (rem) { removeCartItem(rem.dataset.removeKey); }
    });

    function openCart() {
        lastFocusedEl = document.activeElement;
        cartDrawer.classList.add("open");
        cartBackdrop.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
        cartTrigger.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
        cartClose.focus();
    }

    function closeCart() {
        if (!cartDrawer.classList.contains("open")) return;
        cartDrawer.classList.remove("open");
        cartBackdrop.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
        cartTrigger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    cartTrigger.addEventListener("click", openCart);
    mobileCartBar.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    cartBackdrop.addEventListener("click", closeCart);

    cartClearBtn.addEventListener("click", () => {
        cart = [];
        saveCart();
        renderCart();
        showToast("Sipariş listeniz temizlendi.");
    });

    cartCheckoutWa.addEventListener("click", () => {
        if (cart.length === 0) return;
        const lines = ["Merhaba Köz & Duman, aşağıdaki siparişi vermek istiyorum:", ""];
        let total = 0;

        cart.forEach((item) => {
            const lineTotal = item.unitPrice * item.qty;
            total += lineTotal;
            const extrasStr = item.extras && item.extras.length ? ` (${item.extras.join(", ")})` : "";
            lines.push(`• ${item.qty}x ${item.name}${extrasStr} — ${formatPrice(lineTotal)}`);
        });

        const note = cartOrderNote.value.trim();
        if (note) {
            lines.push("", `Mutfak Notu: ${note}`);
        }
        lines.push("", `Toplam Tutar: ${formatPrice(total)}`);

        const url = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(lines.join("\n"))}`;
        window.open(url, "_blank", "noopener");
    });

    // === MOBILE NAVIGATION DRAWER ===
    function openMobileDrawer() {
        lastFocusedEl = document.activeElement;
        mobileDrawer.classList.add("open");
        mobileDrawerBackdrop.classList.add("open");
        menuToggle.classList.add("open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        menuToggle.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
        mobileDrawerClose.focus();
    }

    function closeMobileDrawer() {
        if (!mobileDrawer.classList.contains("open")) return;
        mobileDrawer.classList.remove("open");
        mobileDrawerBackdrop.classList.remove("open");
        menuToggle.classList.remove("open");
        mobileDrawer.setAttribute("aria-hidden", "true");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    menuToggle.addEventListener("click", () => {
        if (mobileDrawer.classList.contains("open")) closeMobileDrawer();
        else openMobileDrawer();
    });
    mobileDrawerClose.addEventListener("click", closeMobileDrawer);
    mobileDrawerBackdrop.addEventListener("click", closeMobileDrawer);
    mobileDrawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", closeMobileDrawer);
    });

    // === GALLERY LIGHTBOX ===
    function showLightboxImage(idx) {
        activeGalleryIdx = (idx + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
        const item = GALLERY_IMAGES[activeGalleryIdx];
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
        lightboxCaption.textContent = item.caption;
    }

    function openLightbox(idx) {
        lastFocusedEl = document.activeElement;
        showLightboxImage(idx);
        lightboxModal.classList.add("open");
        lightboxModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightboxModal.classList.contains("open")) return;
        lightboxModal.classList.remove("open");
        lightboxModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    $("galleryGrid").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-gallery-index]");
        if (btn) openLightbox(Number(btn.dataset.galleryIndex));
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => showLightboxImage(activeGalleryIdx - 1));
    lightboxNext.addEventListener("click", () => showLightboxImage(activeGalleryIdx + 1));
    lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) closeLightbox();
    });

    // === GLOBAL KEYBOARD HANDLING ===
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            closeCart();
            closeMobileDrawer();
            closeLightbox();
        }
        if (lightboxModal.classList.contains("open")) {
            if (e.key === "ArrowLeft") showLightboxImage(activeGalleryIdx - 1);
            if (e.key === "ArrowRight") showLightboxImage(activeGalleryIdx + 1);
        }
    });

    // === RESERVATION FORM ===
    function initReservationDate() {
        if (!resDateInput) return;
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const dd = String(today.getDate()).padStart(2, "0");
        const isoToday = `${yyyy}-${mm}-${dd}`;
        resDateInput.min = isoToday;
        resDateInput.value = isoToday;
    }

    function clearFieldError(inputId, errId) {
        $(inputId).classList.remove("invalid");
        $(errId).textContent = "";
    }

    ["resName", "resPhone", "resDate"].forEach((id) => {
        const el = $(id);
        if (el) {
            el.addEventListener("input", () => {
                const errId = `err${id.replace("res", "")}`;
                clearFieldError(id, errId);
            });
        }
    });

    reservationForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("resName").value.trim();
        const phone = $("resPhone").value.trim();
        const date = resDateInput.value;
        const time = $("resTime").value;
        const guests = $("resGuests").value;
        const seating = reservationForm.querySelector('input[name="seating"]:checked')?.value || "İç Mekan";
        const note = $("resNote").value.trim();

        let valid = true;

        if (name.length < 2) {
            $("resName").classList.add("invalid");
            $("errName").textContent = "Lütfen adınızı ve soyadınızı girin.";
            valid = false;
        }
        const digits = phone.replace(/\D/g, "");
        if (digits.length < 10) {
            $("resPhone").classList.add("invalid");
            $("errPhone").textContent = "Geçerli bir telefon numarası girin (en az 10 hane).";
            valid = false;
        }
        if (!date) {
            resDateInput.classList.add("invalid");
            $("errDate").textContent = "Lütfen bir tarih seçin.";
            valid = false;
        }

        if (!valid) return;

        const refCode = `KD-${Math.floor(1000 + Math.random() * 9000)}`;
        const formattedDate = date.split("-").reverse().join(".");
        resCode.textContent = refCode;
        resSummaryText.textContent = `${name} adına ${formattedDate} saat ${time} için ${guests} (${seating}) masa talebiniz oluşturuldu.`;

        const waMsg = [
            `Merhaba Köz & Duman, masa rezervasyonumu onaylamak istiyorum:`,
            `• Ref Kodu: ${refCode}`,
            `• İsim: ${name}`,
            `• Telefon: ${phone}`,
            `• Tarih / Saat: ${formattedDate} — ${time}`,
            `• Kişi / Alan: ${guests} (${seating})`,
            note ? `• Not: ${note}` : ""
        ].filter(Boolean).join("\n");

        resWaConfirm.href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(waMsg)}`;
        reservationForm.classList.add("hidden");
        reservationSuccess.classList.remove("hidden");
        showToast("Rezervasyon talebiniz oluşturuldu.");
    });

    resNewBtn.addEventListener("click", () => {
        reservationForm.reset();
        initReservationDate();
        reservationSuccess.classList.add("hidden");
        reservationForm.classList.remove("hidden");
    });

    // === COPY ADDRESS ===
    copyAddressBtn.addEventListener("click", async () => {
        const address = $("restaurantAddress").textContent.trim();
        try {
            await navigator.clipboard.writeText(address);
            showToast("Adres panoya kopyalandı.");
        } catch {
            const ta = document.createElement("textarea");
            ta.value = address;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
            showToast("Adres panoya kopyalandı.");
        }
    });

    // === INIT ===
    initEmbers();
    initMagneticButtons();
    initReservationDate();
    updateOpenStatus();
    updateCategoryCounts();
    renderSignatures();
    renderReviews();
    renderCombos();
    renderMenu();
    renderCart();
    initHeroSlider();
    createCarousel({
        viewportId: "signatureViewport",
        trackId: "signatureGrid",
        prevId: "sigPrev",
        nextId: "sigNext",
        progressId: "sigProgressFill"
    });
    createCarousel({
        viewportId: "reviewsViewport",
        trackId: "reviewsTrack",
        prevId: "revPrev",
        nextId: "revNext",
        dotsId: "revDots",
        autoplayMs: 6000
    });
    requestAnimationFrame(moveTabIndicator);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(moveTabIndicator);
    }
})();
