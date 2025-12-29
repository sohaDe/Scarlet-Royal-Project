
window.addEventListener("DOMContentLoaded", () => {
    const isMobile = window.innerWidth < 992;
    const activeTitleId = isMobile ? "#RankedTitle" : "#caseTitle";
    const titleSpans = document.querySelectorAll(`${activeTitleId} span`);

    gsap.from(titleSpans, {
        opacity: 0,
        y: 30,
        filter: "blur(10px)",
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        delay: 0.4,
        immediateRender: true
    });
});

const nextBtn = document.getElementById("nextBtn");
const textStack = document.getElementById("textStack");
const imageStack = document.getElementById("imageStack");


const getVisibleImages = () => {
    const images = Array.from(document.querySelectorAll("#imageStack img"));
    return images.filter(img => {
        const style = window.getComputedStyle(img);
        return style.display !== 'none' && style.visibility !== 'hidden';
    });
};

const updateTextClasses = () => {
    const items = textStack.querySelectorAll(".text-item");
    const isMobile = window.innerWidth < 992; // ⬅️ تعديل هنا: تحديد حالة الجهاز

    items.forEach((item, idx) => {
        item.classList.remove("prev", "current", "next", "next-2");
        gsap.set(item, { clearProps: "all" });

        if (idx === 0) item.classList.add("prev");
        else if (idx === 1) item.classList.add("current");
        else if (idx === 2) item.classList.add("next");
        else item.classList.add("next-2");

        if (isMobile) {
            item.style.cursor = "pointer";
        } else {
            if (item.classList.contains("current")) {
                item.style.cursor = "pointer";
            } else {
                item.style.cursor = "default";
            }
        }
    });
};


const animateImages = () => {
    const isMobile = window.innerWidth < 992;
    const images = Array.from(document.querySelectorAll("#imageStack img"));

    const lastImg = images[images.length - 1];
    imageStack.insertBefore(lastImg, imageStack.firstChild);
    const updatedImages = getVisibleImages();

    updatedImages.forEach((img, i) => {
        img.classList.remove('pos-1', 'pos-2', 'pos-3', 'pos-main', 'main-img', 'stack-img');
        const isMain = i === updatedImages.length - 1;
        const newClass = isMain ? "pos-main" : `pos-${i + 1}`;
        img.classList.add(newClass);

        if (isMain) {
            img.classList.add("main-img");
            gsap.set(img, { scaleX: 1 });
            gsap.fromTo(img,
                { scale: 0.8, opacity: 0.4, y: 40, filter: "blur(3px)" },
                {
                    scale: 1, opacity: 1, y: 0, filter: "blur(0px)",
                    duration: 0.7, ease: "power3.out",
                    xPercent: isMobile ? -50 : 0,
                    overwrite: true
                }
            );
        } else {
            img.classList.add("stack-img");
            gsap.set(img, { scaleX: -1 });
            gsap.to(img, { opacity: 1, duration: 0.5, xPercent: 0 });
        }
    });
};


const handleTextTransition = () => {
    const isMobile = window.innerWidth < 992;
    const oldCurrent = textStack.querySelector(".current");

    if (isMobile) {
        const nextText = textStack.querySelector(".next");
        gsap.to(oldCurrent, { xPercent: -100, opacity: 0, duration: 0.5 });
        gsap.to(nextText, { xPercent: 0, opacity: 1, scale: 1.1, duration: 0.5 });

        setTimeout(() => {
            textStack.appendChild(textStack.firstElementChild);
            updateTextClasses();
        }, 500);
    } else {
        gsap.to(oldCurrent, {
            opacity: 0,
            y: -30,
            duration: 0.4,
            onComplete: () => {
                textStack.appendChild(textStack.firstElementChild);
                updateTextClasses();
                const newCurrent = textStack.querySelector(".current");
                gsap.fromTo(newCurrent,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.5 });
            }
        });
    }
};


window.addEventListener("load", () => {
    const isMobile = window.innerWidth < 992;
    const mainImgElement = document.getElementById("main-img");
    if (mainImgElement) {
        if (isMobile) {
            mainImgElement.src = "assets/images/card5.webp";
        } else {
            mainImgElement.src = "assets/images/card1.webp";
        }
    }
    gsap.set("#imageStack img, .text-item", { clearProps: "all" });
    updateTextClasses();

    const visibleImages = getVisibleImages();
    visibleImages.forEach((img, i) => {
        const isMain = i === visibleImages.length - 1;
        img.classList.add(isMain ? "pos-main" : `pos-${i + 1}`);

        gsap.set(img, {
            scaleX: isMain ? 1 : -1,
            opacity: isMain ? 1 : 0.9,
            y: 0,
            xPercent: (isMobile && isMain) ? -50 : 0
        });
    });

    gsap.to(".text-item", { opacity: 1, y: 0, duration: 0.8, stagger: 0.2 });
});


const initButtonEffects = () => {
    gsap.to(nextBtn, { scale: 1.08, repeat: -1, yoyo: true, duration: 1.1, ease: "power1.inOut" });
    gsap.to("#nextBtn svg", { filter: "drop-shadow(0 0 10px #f05f18)", repeat: -1, yoyo: true, duration: 1.4 });
};

initButtonEffects();
let lastWidth = window.innerWidth;

window.addEventListener("resize", () => {
    const currentWidth = window.innerWidth;

    if ((lastWidth >= 992 && currentWidth < 992) || (lastWidth < 992 && currentWidth >= 992)) {
        location.reload();
    }
    lastWidth = currentWidth;
});
const openProjectModal = (element) => {
    const title = element.getAttribute("data-title") || element.querySelector("h5")?.innerText;
    const description = element.getAttribute("data-description") || element.querySelector("p")?.innerText;
    const imgSrc = element.tagName === "IMG" ? element.src : document.querySelector(".pos-main").src;

    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDescription").innerText = description;
    document.getElementById("modalImg").src = imgSrc;

    const projectModal = new bootstrap.Modal(document.getElementById('projectModal'));
    projectModal.show();
};

imageStack.addEventListener("click", (e) => {
    const clickedImg = e.target.closest("img");
    if (clickedImg && clickedImg.classList.contains("pos-main")) {
        openProjectModal(clickedImg);
    }
});

textStack.addEventListener("click", (e) => {
    const clickedText = e.target.closest(".text-item");
    if (clickedText && clickedText.classList.contains("current")) {
        openProjectModal(clickedText);
    }
});
let isDragging = false;
let startX = 0;

imageStack.querySelectorAll('img').forEach(img => {
    img.addEventListener('dragstart', (e) => e.preventDefault());
});

const handleGesture = (endX) => {
    const threshold = 50;
    if (startX - endX > threshold) {
        nextBtn.click();
    } else if (endX - startX > threshold) {
        console.log("Swiped Right");
        nextBtn.click();
    }
};

imageStack.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.pageX;
    imageStack.style.cursor = 'grabbing';
});

window.addEventListener('mouseup', e => {
    if (!isDragging) return;
    isDragging = false;
    imageStack.style.cursor = 'pointer';
    handleGesture(e.pageX);
});

imageStack.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
}, { passive: true });

imageStack.addEventListener('touchend', e => {
    const endX = e.changedTouches[0].clientX;
    handleGesture(endX);
}, { passive: true });
const goToNext = () => {
    if (imageStack.classList.contains("animating")) return;
    imageStack.classList.add("animating");

    setTimeout(() => {
        imageStack.classList.remove("animating");
    }, 700);

    animateImages();
    handleTextTransition();
};

nextBtn.onclick = goToNext;
let isTextDragging = false;
let textStartX = 0;

textStack.addEventListener('mousedown', e => {
    if (window.innerWidth >= 992) return;
    isTextDragging = true;
    textStartX = e.pageX;
    textStack.style.cursor = 'grabbing';
});

textStack.addEventListener('touchstart', e => {
    if (window.innerWidth >= 992) return;
    textStartX = e.touches[0].clientX;
}, { passive: true });

const handleTextEnd = (endX) => {
    if (window.innerWidth >= 992) return;
    const threshold = 50;
    if (textStartX - endX > threshold) {
        goToNext();
    } else if (endX - textStartX > threshold) {
        goToNext();
    }
};

window.addEventListener('mouseup', e => {
    if (!isTextDragging) return;
    isTextDragging = false;
    textStack.style.cursor = 'pointer';
    handleTextEnd(e.pageX);
});

textStack.addEventListener('touchend', e => {
    if (window.innerWidth >= 992) return;
    const endX = e.changedTouches[0].clientX;
    handleTextEnd(endX);
}, { passive: true });