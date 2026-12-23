$(document).ready(function () {

    $('.mainslider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        pauseOnHover: true,
        prevArrow: false,
        nextArrow: false,
        autoplaySpeed: 5000
    });

    $('.logoslide').slick({
        slidesToScroll: 1,
        autoplay: true,
        slidesToShow: 5,
        lazyLoad: "progressive",
        autoplaySpeed: 5000,
        infinite: true,
        prevArrow: false,
        nextArrow: false,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2
                }
            }
        ]
    });

    $('.slider-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        asNavFor: '.slider-nav'
    });

    $('.slider-nav').slick({
        slidesToShow: 4, // Adjust based on the number of images
        slidesToScroll: 1,
        asNavFor: '.slider-for',
        dots: false,
        focusOnSelect: true,
        infinite: false, // Disable sliding
        arrows: false, // Remove navigation arrows
        variableWidth: true, // Allow thumbnails to fit dynamically
        draggable: true, // Allow dragging in thumbnail navigation
        swipeToSlide: true
    });



});

