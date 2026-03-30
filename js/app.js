/* ===================================
   مطعم أمان - ملف JavaScript الرئيسي
   يتعامل مع: التنقل، فلترة الوجبات، نموذج التواصل
   =================================== */

// ===== بيانات الوجبات =====
// كل وجبة تحتوي على: الاسم، الوصف، المكونات، مسببات الحساسية، تحذيرات التلوث المتبادل
const meals = [
    {
        id: 1,
        name: "سلطة الكينوا بالخضار",
        description: "سلطة صحية ومنعشة مع الكينوا والخضار الطازجة وصلصة الليمون وزيت الزيتون",
        image: "🥗",
        price: "35 ر.س",
        ingredients: "كينوا، خيار، طماطم، بصل أحمر، بقدونس، نعناع، ليمون، زيت زيتون، ملح، فلفل",
        allergens: [],
        crossContamination: "",
        category: "سلطات"
    },
    {
        id: 2,
        name: "دجاج مشوي بالأعشاب",
        description: "صدر دجاج مشوي متبل بالأعشاب العطرية مع أرز بسمتي وخضار سوتيه",
        image: "🍗",
        price: "55 ر.س",
        ingredients: "صدر دجاج، أرز بسمتي، كوسة، جزر، بروكلي، زعتر، إكليل الجبل، ثوم، زيت زيتون، ملح، فلفل",
        allergens: [],
        crossContamination: "قد يحتوي على آثار من القمح بسبب التحضير في مطبخ مشترك",
        category: "أطباق رئيسية"
    },
    {
        id: 3,
        name: "معكرونة بصلصة الطماطم",
        description: "معكرونة إيطالية بصلصة الطماطم الطازجة والريحان مع جبنة البارميزان",
        image: "🍝",
        price: "42 ر.س",
        ingredients: "معكرونة (دقيق القمح، بيض)، طماطم، ثوم، بصل، ريحان، جبنة بارميزان (حليب)، زيت زيتون، ملح",
        allergens: ["wheat", "eggs", "milk"],
        crossContamination: "",
        category: "أطباق رئيسية"
    },
    {
        id: 4,
        name: "سمك السلمون المشوي",
        description: "فيليه سلمون طازج مشوي مع صلصة الليمون والشبت وبطاطا مهروسة",
        image: "🐟",
        price: "75 ر.س",
        ingredients: "سلمون طازج، بطاطا، زبدة (حليب)، ليمون، شبت، ثوم، ملح، فلفل أبيض",
        allergens: ["fish", "milk"],
        crossContamination: "يُحضر في نفس المطبخ الذي يتعامل مع المحار",
        category: "مأكولات بحرية"
    },
    {
        id: 5,
        name: "برجر اللحم الكلاسيكي",
        description: "برجر لحم بقري طازج مع خس وطماطم وبصل وصلصة خاصة في خبز بريوش",
        image: "🍔",
        price: "48 ر.س",
        ingredients: "لحم بقري، خبز بريوش (دقيق القمح، بيض، حليب، زبدة)، خس، طماطم، بصل، مخلل، صلصة خاصة (بيض، خردل)",
        allergens: ["wheat", "eggs", "milk"],
        crossContamination: "قد يحتوي على آثار من المكسرات والسمسم",
        category: "أطباق رئيسية"
    },
    {
        id: 6,
        name: "شوربة العدس",
        description: "شوربة عدس تقليدية غنية بالتوابل العربية مع الليمون والخبز المحمص",
        image: "🍲",
        price: "22 ر.س",
        ingredients: "عدس أحمر، بصل، جزر، بطاطا، ثوم، كمون، كركم، ملح، ليمون، زيت زيتون",
        allergens: [],
        crossContamination: "يُقدم مع خبز محمص يحتوي على القمح (يمكن طلبه بدون خبز)",
        category: "شوربات"
    },
    {
        id: 7,
        name: "كباب لحم مشوي",
        description: "كباب لحم غنم مفروم متبل بالبهارات العربية مع أرز وسلطة فتوش",
        image: "🥩",
        price: "60 ر.س",
        ingredients: "لحم غنم مفروم، بصل، بقدونس، بهارات مشكلة، ملح، فلفل، أرز بسمتي",
        allergens: [],
        crossContamination: "سلطة الفتوش المرفقة تحتوي على خبز (قمح)",
        category: "أطباق رئيسية"
    },
    {
        id: 8,
        name: "جمبري بالثوم والزبدة",
        description: "جمبري طازج مقلي بالثوم والزبدة مع أرز بالزعفران",
        image: "🦐",
        price: "80 ر.س",
        ingredients: "جمبري طازج، زبدة (حليب)، ثوم، بقدونس، ليمون، أرز، زعفران، ملح، فلفل",
        allergens: ["shellfish", "milk"],
        crossContamination: "يُحضر في نفس المطبخ الذي يتعامل مع السمك",
        category: "مأكولات بحرية"
    },
    {
        id: 9,
        name: "سلطة الدجاج بالمكسرات",
        description: "سلطة دجاج مشوي مع جوز وكاجو وصلصة العسل والخردل",
        image: "🥗",
        price: "40 ر.س",
        ingredients: "دجاج مشوي، خس، جوز، كاجو، طماطم كرزية، عسل، خردل، زيت زيتون، ليمون",
        allergens: ["tree-nuts"],
        crossContamination: "قد يحتوي على آثار من الفول السوداني",
        category: "سلطات"
    },
    {
        id: 10,
        name: "تبولة لبنانية",
        description: "تبولة تقليدية طازجة مع البرغل والبقدونس والطماطم والنعناع",
        image: "🥬",
        price: "25 ر.س",
        ingredients: "برغل (قمح)، بقدونس، طماطم، نعناع، بصل أخضر، ليمون، زيت زيتون، ملح",
        allergens: ["wheat"],
        crossContamination: "",
        category: "سلطات"
    },
    {
        id: 11,
        name: "ستيك لحم مع خضار",
        description: "ستيك لحم بقري مشوي على الفحم مع خضار مشوية موسمية",
        image: "🥩",
        price: "85 ر.س",
        ingredients: "ستيك لحم بقري، فلفل رومي، كوسة، باذنجان، بصل، ثوم، زيت زيتون، ملح، فلفل أسود، إكليل الجبل",
        allergens: [],
        crossContamination: "",
        category: "أطباق رئيسية"
    },
    {
        id: 12,
        name: "كيكة الشوكولاتة",
        description: "كيكة شوكولاتة غنية مع صلصة الشوكولاتة الداكنة والفراولة الطازجة",
        image: "🍫",
        price: "30 ر.س",
        ingredients: "دقيق القمح، بيض، زبدة (حليب)، سكر، كاكاو، شوكولاتة داكنة (قد تحتوي على حليب)، فانيليا، بيكنج باودر",
        allergens: ["wheat", "eggs", "milk"],
        crossContamination: "يُحضر في نفس المطبخ الذي يتعامل مع المكسرات والفول السوداني",
        category: "حلويات"
    },
    {
        id: 13,
        name: "فواكه موسمية طازجة",
        description: "طبق من الفواكه الموسمية الطازجة المقطعة مع العسل",
        image: "🍇",
        price: "20 ر.س",
        ingredients: "فواكه موسمية طازجة (فراولة، كيوي، مانجو، عنب، موز)، عسل طبيعي",
        allergens: [],
        crossContamination: "",
        category: "حلويات"
    },
    {
        id: 14,
        name: "حمص بالطحينة",
        description: "حمص كريمي بالطحينة مع زيت الزيتون والبابريكا",
        image: "🫘",
        price: "18 ر.س",
        ingredients: "حمص مسلوق، طحينة (سمسم)، ليمون، ثوم، زيت زيتون، كمون، بابريكا، ملح",
        allergens: [],
        crossContamination: "يُقدم عادة مع خبز (قمح). الطحينة تُصنع من السمسم",
        category: "مقبلات"
    },
    {
        id: 15,
        name: "ساندويتش الفلافل",
        description: "فلافل مقرمشة مع الخضار والطحينة في خبز عربي",
        image: "🧆",
        price: "20 ر.س",
        ingredients: "فول مدشوش، بقدونس، كزبرة، بصل، ثوم، كمون، خبز عربي (قمح)، خس، طماطم، مخلل، طحينة",
        allergens: ["wheat"],
        crossContamination: "يُقلى في زيت مشترك مع أطعمة أخرى",
        category: "أطباق رئيسية"
    },
    {
        id: 16,
        name: "دجاج بالكاري وحليب جوز الهند",
        description: "دجاج بصلصة الكاري الكريمية مع حليب جوز الهند والأرز",
        image: "🍛",
        price: "50 ر.س",
        ingredients: "دجاج، حليب جوز الهند، بصل، ثوم، زنجبيل، كاري، كركم، طماطم، كزبرة، أرز بسمتي",
        allergens: [],
        crossContamination: "قد يحتوي على آثار من الفول السوداني (وصفات آسيوية أخرى في المطبخ)",
        category: "أطباق رئيسية"
    },
    {
        id: 17,
        name: "كعكة الجزر بالجوز",
        description: "كعكة جزر رطبة مع الجوز وكريمة الجبن",
        image: "🥕",
        price: "28 ر.س",
        ingredients: "جزر مبشور، دقيق القمح، بيض، سكر، زيت نباتي، جوز، قرفة، جبنة كريم (حليب)، فانيليا",
        allergens: ["wheat", "eggs", "milk", "tree-nuts"],
        crossContamination: "قد يحتوي على آثار من الفول السوداني",
        category: "حلويات"
    },
    {
        id: 18,
        name: "أرز بالخضار والزعفران",
        description: "أرز بسمتي مع الخضار الموسمية والزعفران والبهارات العربية",
        image: "🍚",
        price: "30 ر.س",
        ingredients: "أرز بسمتي، جزر، بازلاء، ذرة، فلفل رومي، بصل، زعفران، هيل، قرفة، زيت زيتون، ملح",
        allergens: [],
        crossContamination: "",
        category: "أطباق رئيسية"
    }
];

// ===== خريطة أيقونات وأسماء مسببات الحساسية =====
const allergenInfo = {
    "peanuts":   { icon: "🥜", name: "الفول السوداني" },
    "tree-nuts": { icon: "🌰", name: "المكسرات" },
    "milk":      { icon: "🥛", name: "الحليب" },
    "eggs":      { icon: "🥚", name: "البيض" },
    "wheat":     { icon: "🌾", name: "القمح (الجلوتين)" },
    "fish":      { icon: "🐟", name: "السمك" },
    "shellfish": { icon: "🦐", name: "المحار" }
};

// ===== تهيئة الصفحة عند التحميل =====
document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initMenuPage();
    initContactPage();
});

// ===== التنقل المتجاوب (للهاتف) =====
function initNavigation() {
    var toggle = document.querySelector(".menu-toggle");
    var navLinks = document.querySelector(".nav-links");

    if (toggle && navLinks) {
        toggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            // تغيير أيقونة الزر
            toggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
        });

        // إغلاق القائمة عند الضغط على رابط
        var links = navLinks.querySelectorAll("a");
        for (var i = 0; i < links.length; i++) {
            links[i].addEventListener("click", function () {
                navLinks.classList.remove("open");
                toggle.textContent = "☰";
            });
        }
    }
}

// ===== صفحة قائمة الطعام =====
function initMenuPage() {
    var menuGrid = document.getElementById("menuGrid");
    if (!menuGrid) return; // ليست صفحة القائمة

    // عرض جميع الوجبات عند التحميل
    renderMeals(meals, []);

    // تهيئة فلاتر الحساسية
    var filterCheckboxes = document.querySelectorAll("#allergyFilters input[type='checkbox']");
    for (var i = 0; i < filterCheckboxes.length; i++) {
        filterCheckboxes[i].addEventListener("change", handleFilterChange);
    }

    // زر إزالة الفلاتر
    var clearBtn = document.getElementById("clearFilters");
    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            for (var i = 0; i < filterCheckboxes.length; i++) {
                filterCheckboxes[i].checked = false;
                filterCheckboxes[i].closest(".filter-checkbox").classList.remove("active");
            }
            handleFilterChange();
        });
    }
}

// ===== معالجة تغيير الفلاتر =====
function handleFilterChange() {
    var checkboxes = document.querySelectorAll("#allergyFilters input[type='checkbox']");
    var selectedAllergens = [];

    // جمع مسببات الحساسية المحددة وتحديث مظهر الأزرار
    for (var i = 0; i < checkboxes.length; i++) {
        var parentLabel = checkboxes[i].closest(".filter-checkbox");
        if (checkboxes[i].checked) {
            selectedAllergens.push(checkboxes[i].value);
            parentLabel.classList.add("active");
        } else {
            parentLabel.classList.remove("active");
        }
    }

    // عرض رسالة الفلترة
    var filterMessage = document.getElementById("filterMessage");
    if (filterMessage) {
        filterMessage.style.display = selectedAllergens.length > 0 ? "block" : "none";
    }

    // عرض الوجبات المفلترة
    renderMeals(meals, selectedAllergens);
}

// ===== عرض الوجبات في الشبكة =====
function renderMeals(mealsList, selectedAllergens) {
    var menuGrid = document.getElementById("menuGrid");
    var noResults = document.getElementById("noResults");
    if (!menuGrid) return;

    menuGrid.innerHTML = "";
    var visibleCount = 0;

    for (var i = 0; i < mealsList.length; i++) {
        var meal = mealsList[i];
        // تحديد هل الوجبة آمنة: لا تحتوي على أي من مسببات الحساسية المحددة
        var isSafe = true;
        if (selectedAllergens.length > 0) {
            for (var j = 0; j < selectedAllergens.length; j++) {
                if (meal.allergens.indexOf(selectedAllergens[j]) !== -1) {
                    isSafe = false;
                    break;
                }
            }
        }

        // إذا كانت الوجبة غير آمنة وتوجد فلاتر نشطة، لا نعرضها
        if (!isSafe && selectedAllergens.length > 0) {
            continue;
        }

        visibleCount++;
        var card = createMealCard(meal, selectedAllergens.length > 0 && isSafe);
        menuGrid.appendChild(card);
    }

    // عرض رسالة "لا توجد نتائج" إذا لزم الأمر
    if (noResults) {
        noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
}

// ===== إنشاء بطاقة وجبة =====
function createMealCard(meal, showSafeBadge) {
    var card = document.createElement("div");
    card.className = "meal-card" + (showSafeBadge ? " safe" : "");

    // بناء HTML لأيقونات مسببات الحساسية
    var allergensHTML = "";
    if (meal.allergens.length > 0) {
        for (var i = 0; i < meal.allergens.length; i++) {
            var info = allergenInfo[meal.allergens[i]];
            if (info) {
                allergensHTML += '<span class="allergen-badge">' +
                    '<span class="allergen-badge-icon">' + info.icon + '</span>' +
                    info.name + '</span>';
            }
        }
    }

    // بناء HTML لتحذير التلوث المتبادل
    var crossHTML = "";
    if (meal.crossContamination) {
        crossHTML = '<div class="cross-contamination">⚠️ تنبيه: ' + meal.crossContamination + '</div>';
    }

    // بناء HTML لشارة الأمان
    var safeBadgeHTML = '<div class="meal-safe-badge">✅ مناسب لك - وجبة آمنة</div>';

    card.innerHTML =
        '<div class="meal-image">' + meal.image + '</div>' +
        '<div class="meal-content">' +
            '<div class="meal-header">' +
                '<h3 class="meal-name">' + meal.name + '</h3>' +
                '<span class="meal-price">' + meal.price + '</span>' +
            '</div>' +
            '<p class="meal-description">' + meal.description + '</p>' +
            '<div class="meal-ingredients">' +
                '<h4>المكونات:</h4>' +
                '<p>' + meal.ingredients + '</p>' +
            '</div>' +
            (allergensHTML ? '<div class="meal-allergens">' + allergensHTML + '</div>' : '') +
            crossHTML +
            safeBadgeHTML +
        '</div>';

    return card;
}

// ===== صفحة التواصل =====
function initContactPage() {
    var contactForm = document.getElementById("contactForm");
    if (!contactForm) return; // ليست صفحة التواصل

    var subjectSelect = document.getElementById("subject");
    var mealNameGroup = document.getElementById("mealNameGroup");

    // إظهار/إخفاء حقل اسم الوجبة حسب سبب التواصل
    if (subjectSelect && mealNameGroup) {
        subjectSelect.addEventListener("change", function () {
            mealNameGroup.style.display =
                (this.value === "ingredient-check" || this.value === "custom-meal")
                    ? "block"
                    : "none";
        });
    }

    // معالجة إرسال النموذج
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // التحقق من صحة البيانات
        var name = document.getElementById("name").value.trim();
        var email = document.getElementById("email").value.trim();
        var message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("يرجى ملء جميع الحقول المطلوبة");
            return;
        }

        // إخفاء النموذج وإظهار رسالة النجاح
        contactForm.style.display = "none";
        var successMsg = document.getElementById("successMessage");
        if (successMsg) {
            successMsg.style.display = "block";
        }
    });
}
