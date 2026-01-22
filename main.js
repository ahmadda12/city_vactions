JavaScript// ──────────────── صفحة تفاصيل الفعالية ────────────────
if (document.querySelector("#title")) {   // موجودة فقط في event.html

    const params = new URLSearchParams(window.location.search);
    const eventId = params.get("event") || "1";   // fallback

    const eventsData = {
        "1": {
            title: "أمسية موسيقية – ليلة الطرب الأصيل",
            desc: "حفلة موسيقية مميزة تجمع بين الكلاسيكيات العربية والأداء الحي لفرقة محترفة. مناسبة لعشاق الطرب والموسيقى الشرقية الأصيلة.",
            date: "30 يناير 2026 – 8:00 مساءً",
            place: "المسرح الوطني – قاعة الدرة",
            image: "2.jpg"
        },
        "2": {
            title: "ماراثون المدينة السنوي",
            desc: "سباق مفتوح لجميع الفئات العمرية (مسافات 5 كم – 10 كم – نصف ماراثون). جوائز قيمة وأجواء احتفالية.",
            date: "5 فبراير 2026 – 7:00 صباحاً",
            place: "ساحة الأمويين + مسار الواجهة البحرية",
            image: "3.jpg"
        },
        "3": {
            title: "المعرض الدولي للكتاب 2026",
            desc: "أكبر تجمع لدور النشر العربية والعالمية – توقيع كتب – ندوات ثقافية – أركان للأطفال.",
            date: "25 – 30 يناير 2026",
            place: "مركز المعارض والمؤتمرات",
            image: "4.jpg"
        }
    };

    const event = eventsData[eventId] || eventsData["1"];

    document.getElementById("title").textContent = event.title;
    document.getElementById("desc").textContent  = event.desc;
    document.getElementById("date").textContent  = event.date;
    document.getElementById("place").textContent = event.place;
    document.getElementById("image").src         = event.image;
    document.getElementById("image").alt         = event.title;
}

// ──────────────── نموذج اتصل بنا ────────────────
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name    = document.getElementById("name")?.value.trim();
        const email   = document.getElementById("email")?.value.trim();
        const message = document.getElementById("message")?.value.trim();

        const alertDiv = document.getElementById("alertPlaceholder");

        if (!name || !email || !message) {
            alertDiv.innerHTML = `
                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                    يرجى تعبئة جميع الحقول المطلوبة
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>`;
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alertDiv.innerHTML = `
                <div class="alert alert-warning alert-dismissible fade show" role="alert">
                    الرجاء إدخال بريد إلكتروني صحيح
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>`;
            return;
        }

        // محاكاة إرسال ناجح
        alertDiv.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>`;

        contactForm.reset();
    });
}