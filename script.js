if (typeof Swiper !== "undefined") {
  var swiper = new Swiper(".popular-content", {
    effect: "coverflow",
    spaceBetween: 30,

    grabCursor: true,
    slidesPerView: 3,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 55,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },
    pagination: {
      el: ".swiper-pagination",
    },
    breakpoints: {
      280: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      320: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      510: {
        slidesPerView: 3,
        spaceBetween: 15,
      },
      758: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
  });

  var cardSwiper = new Swiper(".cardSwiper", {
    effect: "cards",
    grabCursor: true,
    pagination: {
      el: ".cardSwiper .swiper-pagination",
      clickable: true,
    },
  });
}

/// show video

let playButton = document.querySelector(".play-movie");
let watchButton = document.querySelector(".watch-btn");
let video = document.querySelector(".video-container");
let myvideo = document.querySelector("#myvideo");
let closebtn = document.querySelector(".close-video");

function openVideo(event, source) {
  event.preventDefault();
  if (video && myvideo) {
    if (myvideo.getAttribute("src") !== source) {
      myvideo.src = source;
      myvideo.load();
    }

    video.classList.add("show-video");
    myvideo.play().catch(() => {
      console.error(`Unable to play video: ${source}`);
    });
  }
}

if (playButton && video && myvideo) {
  playButton.addEventListener("click", (event) => {
    openVideo(event, playButton.dataset.videoSrc);
  });
  playButton.setAttribute("role", "button");
  playButton.setAttribute("tabindex", "0");
  playButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      openVideo(event, playButton.dataset.videoSrc);
    }
  });
}

if (watchButton && video && myvideo) {
  watchButton.addEventListener("click", (event) => {
    openVideo(event, watchButton.dataset.videoSrc);
  });
}

if (closebtn && video && myvideo) {
  closebtn.onclick = () => {
    video.classList.remove("show-video");
    myvideo.pause();
    myvideo.currentTime = 0;
  };
}