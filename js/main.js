// js/main.js

document.addEventListener("DOMContentLoaded", () => {
  // Swiper
  const swiper = new Swiper(".main_visual .swiper", {
    loop: true,
    speed: 700,
    grabCursor: true,          // 마우스 커서 손모양
    slidesPerView: 1,
    spaceBetween: 0,

    // 자동재생
    autoplay: {
      delay: 2500,
      disableOnInteraction: false, // 드래그/버튼 클릭 후에도 자동재생 계속
      pauseOnMouseEnter: true,     // 마우스 올리면 멈춤
    },

    // 페이지네이션(점)
    pagination: {
      el: ".main_visual .swiper-pagination",
      clickable: true,
    },

    // 네비게이션(화살표)
    navigation: {
      nextEl: ".main_visual .swiper-button-next",
      prevEl: ".main_visual .swiper-button-prev",
    },

    // 키보드 방향키로도 이동(옵션)
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
  });

  // ====== (옵션) TOP 버튼 동작 ======
  const btnTop = document.querySelector(".btn_top");
  if (btnTop) {
    const toggleTopBtn = () => {
      if (window.scrollY > 200) btnTop.classList.remove("hide");
      else btnTop.classList.add("hide");
    };
    toggleTopBtn();
    window.addEventListener("scroll", toggleTopBtn);

    btnTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ====== (옵션) 모바일 메뉴 열고 닫기 ======
  const gnb = document.querySelector(".gnb");
  const dim = document.querySelector(".nav_dim");
  const openBtn = document.querySelector(".btn_trigger.mo");
  const closeBtn = document.querySelector(".btn_close.mo");

  const openNav = () => {
    if (!gnb || !dim) return;
    gnb.classList.add("on");
    dim.classList.add("on");
    document.body.style.overflow = "hidden";
  };

  const closeNav = () => {
    if (!gnb || !dim) return;
    gnb.classList.remove("on");
    dim.classList.remove("on");
    document.body.style.overflow = "";
  };

  if (openBtn) openBtn.addEventListener("click", (e) => { e.preventDefault(); openNav(); });
  if (closeBtn) closeBtn.addEventListener("click", (e) => { e.preventDefault(); closeNav(); });
  if (dim) dim.addEventListener("click", closeNav);
});

