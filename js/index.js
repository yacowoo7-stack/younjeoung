$(document).ready(function() {
    // 1. T_gallery 안의 이미지를 클릭하면
    $('.T_gallery img').click(function() {
        var src = $(this).attr('src'); // 클릭한 이미지 경로 가져오기
        
        $('#popupImg').attr('src', src); // 팝업 이미지에 넣기
        $('#imagePopup').fadeIn(); // 팝업 나타나기 (CSS에서 display:none 상태여야 함)
        $('body').css('overflow', 'hidden'); // 스크롤 금지
    });

    // 2. 팝업창(배경 포함) 누르면 닫기
    $('#imagePopup').click(function() {
        $(this).fadeOut();
        $('body').css('overflow', 'auto'); // 스크롤 다시 허용
    });
});




JavaScript
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,       
    // 한 번에 보여줄 슬라이드 개수
    spaceBetween: 30,      
     // 슬라이드 사이 간격 (px)
    loop: true,             
    // 무한 루프
    pagination: {           
      
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    // 화면 크기에 따라 슬라이드 개수 조절 (반응형)
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    }
});

