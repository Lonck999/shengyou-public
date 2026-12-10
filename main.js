// slick slide plugin
$(".slider-for").slick({
  asNavFor: ".slider-nav",
  draggable: true,
  fade: true,
  speed: 250,
  slidesToScroll: 1,
  slidesToShow: 1,
  responsive: [
    {
      breakpoint: 951,
      settings: {
        arrows: false,
      },
    },
  ],
});

$(".slider-nav").slick({
  asNavFor: ".slider-for",
  arrows: false,
  dots: false,
  focusOnSelect: true,
  infinite: false,
  slidesToScroll: 1,
  slidesToShow: 5,
  responsive: [
    {
      breakpoint: 951,
      settings: {
        arrows: true,
        centerMode: true,
        centerPadding: "210px",
        infinite: true,
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 700,
      settings: {
        arrows: true,
        centerMode: true,
        centerPadding: "170px",
        infinite: true,
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 601,
      settings: {
        arrows: true,
        centerMode: true,
        infinite: true,
        slidesToShow: 3,
      },
    },
  ],
});

// nav toggle --------

$(".hamburger, .cross").on("click", function () {
  $(".sidebar, .blur").toggleClass("focus");
  $("html, body").toggleClass("stop_scroll");
});

$(".blur, .side_item").on("click", function () {
  $(".sidebar, .blur").removeClass("focus");
  $("html, body").removeClass("stop_scroll");
});

let general_surgery = 5047;
let screenWidth = window.innerWidth;
if (screenWidth <= 950) {
  general_surgery = 8950;
} else {
  general_surgery = 5047;
}

$(window).resize(function (e) {
  screenWidth = e.target.innerWidth;
  if (screenWidth <= 950) {
    general_surgery = 8950;
  } else {
    general_surgery = 5047;
  }
});

$(".general_surgery").on("click", function () {
  window.scrollTo(0, general_surgery);
  navArrive(3);
});

// navItem arrive focus
const section = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".side_item");
const heights = [];
section.forEach((item) => {
  heights.push(item.offsetTop);
});

const screenHeight = window.screen.availHeight / 3;

document.addEventListener("scroll", (e) => {
  const scrollY = window.scrollY;

  if (scrollY < heights[1] - screenHeight) {
    navArrive(0);
  } else if (scrollY < heights[2] - screenHeight) {
    navArrive(1);
  } else if (scrollY < heights[3] - screenHeight) {
    navArrive(2);
  } else if (scrollY < heights[4] - screenHeight / 2) {
    navArrive(3);
  } else if (scrollY < heights[5] - screenHeight) {
    navArrive(4);
  } else {
    navArrive(5);
  }
});

function navRemove() {
  navItems.forEach((item) => {
    item.classList.remove("focus");
  });
}

function navArrive(num) {
  navRemove();
  navItems[num].classList.add("focus");
}
