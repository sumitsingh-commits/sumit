
   $('.hero-slides').slick({
      infinite: true,
      speed: 600,
      autoplay: true,
      autoplaySpeed: 2000,
      arrows: false,
      slidesToShow: 1,
      slidesToScroll: 1

    });

    //  $('.slider-category').slick({
    //   infinite: true,
    //   speed: 600,
    //   autoplay: true,
    //   autoplaySpeed: 1000,
    //   arrows: false,
    //   slidesToShow: 6,
    //   slidesToScroll: 1

    // });

    //   $('.testimonial-slider').slick({
    //   infinite: true,
    //   speed: 500,
    //   autoplay: true,
    //   autoplaySpeed: 2000,
    //   arrows: false,
    //   slidesToShow: 3,
    //   slidesToScroll: 1,

    // });


    $('.slider-category').slick({
  dots: true,
  infinite: true,
  speed: 600,
   autoplaySpeed: 1000,
  arrows: false,
  slidesToShow: 6,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
         speed: 600,
       autoplaySpeed: 1000,
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
       
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});


  $('.testimonial-slider').slick({
  dots: false,
  infinite: true,
  speed: 600,
   autoplaySpeed: 1000,
  arrows: false,
  slidesToShow: 6,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});


