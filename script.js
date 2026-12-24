const track = document.getElementById("track");
const pagerBox = document.getElementById("pager");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const slides = track.children;
const query = window.matchMedia("(max-width: 600px)");

let perView = 3;
let page = 0;
let pageCount = 1;
let dots = [];

function getPerView() {
    return (
        query.matches
        ? 1
        : 3
    );
}

function firstIndex(pageNumber) {
    return Math.min(pageNumber * perView, slides.length - perView);
}

function show() {
    const offset = firstIndex(page) * 100 / perView;
    track.style.transform = "translateX(-" + offset + "%)";
    dots.forEach(function (dot, index) {
        if (index === page) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
}

function goTo(pageNumber) {
    page = (pageNumber + pageCount) % pageCount;
    show();
}

function makeDot(index) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute(
        "aria-label",
        "Страница " + (index + 1) + " из " + pageCount
    );
    dot.addEventListener("click", function () {
        goTo(index);
    });
    return dot;
}

function buildPager() {
    let index;
    pagerBox.textContent = "";
    dots = [];
    for (index = 0; index < pageCount; index += 1) {
        dots.push(makeDot(index));
        pagerBox.appendChild(dots[index]);
    }
}

function update() {
    const current = firstIndex(page);
    perView = getPerView();
    pageCount = Math.ceil(slides.length / perView);
    page = Math.min(Math.floor(current / perView), pageCount - 1);
    buildPager();
    show();
}

prevBtn.addEventListener("click", function () {
    goTo(page - 1);
});

nextBtn.addEventListener("click", function () {
    goTo(page + 1);
});

query.addEventListener("change", update);
update();
