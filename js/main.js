//depth2
/* $(".gnb > li").hover(function () {
    $(this).find(".depth2").stop().slideToggle();
}); */
$(".gnb > li").mouseenter(function () {
    $(this).find(".depth2").stop().slideDown();
});

$(".gnb > li").mouseleave(function () {
    $(this).find(".depth2").stop().slideUp();
});


//.mgnb
$(".btn_ham").click(function () {
    $(".mgnb_wrap").fadeIn();
});

$(".mgnb_close").click(function () {
    $(".mgnb_wrap").fadeOut();
});  // 햄버거 버튼 눌렀을 때 나타나고 , close버튼눌렀을 때 사라지게 하기

$(".mgnb > li").click(function () {
    $(this).find(".mdepth2").stop().slideDown();
    $(this).siblings().find(".mdepth2").stop().slideUp();
});



AOS.init({
    duration: 1000, // 1초
});

// banner
const banner_list = new Swiper(".banner_list", {
    loop: true, //슬라이드 반복
    pagination: {
        el: ".swiper-pagination",
        type: "progressbar", //버튼 종류 설정 'bullets'/'fra'/'progressbar'
        clickable: true, //버튼 클릭 여부
    },
});

//menu
const menu_list = new Swiper(".menu_list", {
    slidesPerView: 1.5,
    breakpoints: {
        750: {
            slidesPerView: 3,
        },
        1200: {
            slidesPerView: 4,
        },
    },

    centeredSlides: true, //기본값 false
    loop: true,
    autoplay: { // 자동슬라이드
        delay: 3000,
        disableOnInteraction: false,
    },
});