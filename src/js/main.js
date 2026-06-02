// Managing sub Links
const subLinks = document.querySelectorAll(".subLink");

subLinks.forEach((li) => {
  if (window.localStorage.getItem("subLinkActive") != null) {
    if (
      li.getAttribute("data-sublink") ==
      window.localStorage.getItem("subLinkActive")
    ) {
      subLinks.forEach((li) => {
        li.classList.remove("active-link");
        li.classList.add("unactive-link");
      });
      li.classList.remove("unactive-link");
      li.classList.add("active-link");
    }
  }

  li.addEventListener("click", (e) => {
    subLinks.forEach((li) => {
      li.classList.remove("active-link");
      li.classList.add("unactive-link");
    });
    e.target.classList.remove("unactive-link");
    e.target.classList.add("active-link");
    window.localStorage.setItem("subLinkActive", e.target.dataset.sublink);
  });
});

// Managing sub Link Content
const cards = document.querySelectorAll(".shop");

cards.forEach((card) => {
  if (card.classList.contains(window.localStorage.getItem("subLinkActive"))) {
    cards.forEach((card) => {
      card.classList.add("hidden");
      card.classList.remove("flex");
    });
    card.classList.remove("hidden");
    card.classList.add("flex");
  }
});

//Managing bottom nav
const mainBtn = document.getElementById("mainBtn");
const mainIcon = document.getElementById("mainIcon");
const rightBtn = document.getElementById("rightBtn");
const leftBtn = document.getElementById("leftBtn");

let open = false;

mainBtn.addEventListener("click", () => {
  open = !open;
  if (open) {
    rightBtn.style.opacity = "1";
    rightBtn.style.transform = "translate(-50%, -50%) translateX(80px)";
    leftBtn.style.opacity = "1";
    leftBtn.style.transform = "translate(-50%, -50%) translateX(-80px)";
    mainIcon.classList.remove("fa-plus");
    mainIcon.classList.add("fa-times");
  } else {
    rightBtn.style.opacity = "0";
    rightBtn.style.transform = "translate(-50%, -50%) translateX(0)";
    leftBtn.style.opacity = "0";
    leftBtn.style.transform = "translate(-50%, -50%) translateX(0)";
    mainIcon.classList.remove("fa-times");
    mainIcon.classList.add("fa-plus");
  }
});
