const pages = document.querySelectorAll(".page");
let current = 0;

function nextPage() {
    pages[current].style.left = "-100%";
    current++;

    if (current < pages.length) {
        pages[current].style.left = "0";
    }
}

document.getElementById("startBtn").onclick = nextPage;
document.getElementById("nextBtn").onclick = nextPage;
document.getElementById("nextBtn2").onclick = nextPage;
document.getElementById("nextBtn3").onclick = nextPage;
document.getElementById("nextBtn4").onclick = nextPage;
