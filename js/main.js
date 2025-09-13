// /js/main.js
(function ($) {
  "use strict";

  window.App = window.App || {};

  function showSpinner() { $('#spinner').addClass('show'); }
  function hideSpinner() { $('#spinner').removeClass('show'); }

  function bindStickyNavbar() {
    $(window).off('scroll.sticky').on('scroll.sticky', function () {
      if ($(this).scrollTop() > 300) {
        $('.sticky-top').addClass('shadow-sm').css('top', '0px');
      } else {
        $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
      }
    });
    $(window).trigger('scroll.sticky');
  }

  function bindBackToTop() {
    $(window).off('scroll.backtop').on('scroll.backtop', function () {
      if ($(this).scrollTop() > 300) $('.back-to-top').fadeIn('slow');
      else $('.back-to-top').fadeOut('slow');
    });
    $('.back-to-top').off('click.backtop').on('click.backtop', function () {
      $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
      return false;
    });
    $(window).trigger('scroll.backtop');
  }

  function initPageEnhancements() {
    try { if (window.WOW) { new WOW().init(); } } catch (e) {}

    try {
      if ($.fn.counterUp) {
        $('[data-toggle="counter-up"]').counterUp({ delay: 10, time: 2000 });
      }
    } catch (e) {}

    try {
      if (typeof Isotope !== 'undefined' && $('.portfolio-container').length) {
        var $grid = $('.portfolio-container').isotope({
          itemSelector: '.portfolio-item',
          layoutMode: 'fitRows'
        });
        $('#portfolio-flters li').off('click.iso').on('click.iso', function () {
          $('#portfolio-flters li').removeClass('active');
          $(this).addClass('active');
          $grid.isotope({ filter: $(this).data('filter') });
        });
      }
    } catch (e) {}

    try {
      if ($.fn.owlCarousel && $('.testimonial-carousel').length) {
        $('.testimonial-carousel').each(function () {
          var $el = $(this);
          if ($el.data('owl.carousel')) { $el.trigger('destroy.owl.carousel'); }
        });
        $('.testimonial-carousel').owlCarousel({
          autoplay: true,
          smartSpeed: 1000,
          items: 1,
          dots: false,
          loop: true,
          nav: true,
          navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
          ]
        });
      }
    } catch (e) {}
  }

  $(function () {
    setTimeout(hideSpinner, 200); // initial hide safeguard
    bindStickyNavbar();
    bindBackToTop();
    initPageEnhancements();

    // Expose API
    window.App.initPageEnhancements = initPageEnhancements;
    window.App.showSpinner = showSpinner;
    window.App.hideSpinner = hideSpinner;
  });

})(jQuery);
