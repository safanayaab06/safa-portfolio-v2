/*
 * main.js - behaviour shared by every page (needs jQuery).
 *   1. Mobile menu
 *   2. Sliding active-page indicator
 *   3. Page transitions
 *   4. Header border and back-to-top button
 */
if (!window.jQuery) {
  // If jQuery is missing, fall back to the plain, fully expanded page.
  document.documentElement.classList.remove('js');
} else {
  jQuery(function ($) {
    'use strict';

    var $window = $(window);
    var $body = $('body');
    var $header = $('.site-header');
    var $nav = $('#site-nav');
    var $menu = $nav.find('ul');
    var $toggle = $('.menu-toggle');
    var $toTop = $('.to-top');
    var wide = window.matchMedia('(min-width: 60em)');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Mobile menu ---------- */
    function setMenu(open) {
      $toggle.attr('aria-expanded', String(open)).text(open ? 'Close' : 'Menu');
      $menu.stop(true, true);
      if (open) {
        $menu.slideDown(reduceMotion ? 0 : 220);
      } else {
        $menu.slideUp(reduceMotion ? 0 : 180, function () {
          $(this).removeAttr('style'); // hand control back to the stylesheet
        });
      }
    }

    function menuIsOpen() {
      return $toggle.attr('aria-expanded') === 'true';
    }

    $toggle.on('click', function () {
      setMenu(!menuIsOpen());
    });

    // Escape closes the menu and returns focus to the button
    $(document).on('keydown', function (event) {
      if (event.key === 'Escape' && menuIsOpen()) {
        setMenu(false);
        $toggle.trigger('focus');
      }
    });

    // Clicking outside the header closes the menu
    $(document).on('click', function (event) {
      if (menuIsOpen() && !$(event.target).closest('.site-header').length) {
        setMenu(false);
      }
    });

    /* ---------- 2. Sliding active-page indicator ---------- */
    var $current = $menu.find('a[aria-current="page"]');
    var $indicator = $('<li class="nav-indicator" aria-hidden="true" role="presentation"></li>').appendTo($menu);

    function moveIndicator($link, animate) {
      if (!wide.matches || !$link.length) { return; }
      var target = { left: $link.position().left, width: $link.outerWidth() };
      $indicator.stop(true);
      if (animate && !reduceMotion) {
        $indicator.animate(target, 220);
      } else {
        $indicator.css(target);
      }
    }

    function resetIndicator() {
      $body.toggleClass('has-indicator', wide.matches && $current.length > 0);
      moveIndicator($current, false);
    }

    $menu.on('mouseenter focusin', 'a', function () { moveIndicator($(this), true); });
    $menu.on('mouseleave focusout', function () { moveIndicator($current, true); });

    resetIndicator();
    // Text widths change once the web fonts arrive
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(resetIndicator); }

    $window.on('resize', function () {
      if (wide.matches) {
        $toggle.attr('aria-expanded', 'false').text('Menu');
        $menu.stop(true, true).removeAttr('style');
      }
      resetIndicator();
    });

    /* ---------- 3. Page transitions ---------- */
    // Fade the current page out before following a link to another page.
    $(document).on('click', 'a[href]', function (event) {
      var href = $(this).attr('href');
      var isLocalPage = /^[\w-]+\.html(#[\w-]+)?$/.test(href);
      var modified = event.which > 1 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

      if (!isLocalPage || modified || this.target || reduceMotion) { return; }
      // A #section link on the current page must scroll, not fade
      if (this.pathname === window.location.pathname && this.hash) { return; }

      event.preventDefault();
      $body.addClass('is-leaving');
      window.setTimeout(function () { window.location.href = href; }, 180);
    });

    // Restores the page if the visitor returns with the Back button
    $window.on('pageshow', function () { $body.removeClass('is-leaving'); });

    /* ---------- 4. Header border and back-to-top ---------- */
    function onScroll() {
      var top = $window.scrollTop();
      $header.toggleClass('is-scrolled', top > 8);
      $toTop.toggleClass('is-visible', top > 240);
    }
    $window.on('scroll', onScroll);
    onScroll();

    // Resume page: "Print this page"
    $('.js-print').on('click', function () { window.print(); });

    $toTop.on('click', function () {
      $('html, body').stop().animate({ scrollTop: 0 }, reduceMotion ? 0 : 450);
      document.getElementById('main').focus({ preventScroll: true });
    });
  });
}
