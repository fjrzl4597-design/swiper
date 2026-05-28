window.addEventListener("load", () => {
    // console.log("로드 완료");
    var swiper = new Swiper(".sw-visual", {});
    var swiper = new Swiper(".sw-contents", {
        autoplay: {
            delay: 1500,
            disableOnInteraction: false,
        },
    });
});
