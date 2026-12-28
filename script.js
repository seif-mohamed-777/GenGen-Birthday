const song = document.getElementById("song");
const intro = document.getElementById("intro");
const openBtn = document.getElementById("openBtn");
const audioHint = document.getElementById("audioHint");
const musicBtn = document.getElementById("musicBtn");


// ===============================
// تشغيل الأغنية
// ===============================

song.volume = 0.8;

async function playMusic() {
    try {
        await song.play();

        if (audioHint) {
            audioHint.textContent = "🎵 الأغنية شغالة";
        }

        if (musicBtn) {
            musicBtn.textContent = "❚❚";
        }

    } catch (error) {

        if (audioHint) {
            audioHint.textContent = "اضغطي الزر عشان تبدأ الأغنية";
        }

    }
}


// ===============================
// زر جاهزة يا حاجة
// ===============================

openBtn.addEventListener("click", async function () {

    // تشغيل الأغنية
    await playMusic();

    // فتح الموقع
    document.body.classList.remove("intro-active");
    document.body.classList.add("site-open");

    // إخفاء شاشة البداية
    intro.classList.add("hide");

    // ننزل لأول قسم في الموقع
    setTimeout(function () {

        const welcome = document.querySelector(".welcome");

        if (welcome) {
            welcome.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    }, 300);

});


// ===============================
// لو ضغطت في أي مكان
// ===============================

document.addEventListener(
    "pointerdown",
    function () {

        if (song.paused) {
            playMusic();
        }

    },
    { once: true }
);


// ===============================
// زر الموسيقى
// ===============================

if (musicBtn) {

    musicBtn.addEventListener("click", async function () {

        if (song.paused) {

            await playMusic();

        } else {

            song.pause();
            musicBtn.textContent = "♫";

        }

    });

}


// ===============================
// زر شوفيها من الأول
// ===============================

const againBtn = document.getElementById("againBtn");

if (againBtn) {

    againBtn.addEventListener("click", function () {

        // نرجع لشاشة البداية
        document.body.classList.remove("site-open");
        document.body.classList.add("intro-active");

        intro.classList.remove("hide");

        // نرجع فوق
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ===============================
// الصور
// ===============================

const photoButtons = [
    ...document.querySelectorAll(".photo")
];

const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewerImg");

let index = 0;


// فتح الصورة
function openPhoto(i) {

    index = i;

    viewerImg.src =
        `images/photo-${String(index + 1).padStart(2, "0")}.jpg`;

    viewer.classList.add("open");
}


// التنقل بين الصور
function movePhoto(step) {

    index =
        (index + step + photoButtons.length)
        % photoButtons.length;

    viewerImg.src =
        `images/photo-${String(index + 1).padStart(2, "0")}.jpg`;
}


// الضغط على الصور
photoButtons.forEach(function (button, i) {

    button.addEventListener("click", function () {

        openPhoto(i);

    });

});


// إغلاق الصور
document
    .getElementById("closeViewer")
    .addEventListener("click", function () {

        viewer.classList.remove("open");

    });


// الصورة السابقة
document
    .getElementById("prev")
    .addEventListener("click", function () {

        movePhoto(-1);

    });


// الصورة التالية
document
    .getElementById("next")
    .addEventListener("click", function () {

        movePhoto(1);

    });


// الضغط خارج الصورة
viewer.addEventListener("click", function (event) {

    if (event.target === viewer) {

        viewer.classList.remove("open");

    }

});


// أزرار الكيبورد
document.addEventListener("keydown", function (event) {

    if (!viewer.classList.contains("open")) {
        return;
    }

    if (event.key === "Escape") {

        viewer.classList.remove("open");

    }

    if (event.key === "ArrowRight") {

        movePhoto(-1);

    }

    if (event.key === "ArrowLeft") {

        movePhoto(1);

    }

});