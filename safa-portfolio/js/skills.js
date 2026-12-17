/*
 * skills.js - interactive skill categories on skills.html.
 * Follows the standard "tabs" pattern: click, or use the arrow, Home and End keys.
 */
jQuery(function ($) {
  'use strict';

  var $tabs = $('[role="tab"]');
  var $panels = $('[role="tabpanel"]');
  var speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250;

  function select(index, moveFocus) {
    var $tab = $tabs.eq(index);
    $tabs.attr({ 'aria-selected': 'false', tabindex: '-1' });
    $tab.attr({ 'aria-selected': 'true', tabindex: '0' });
    $panels.stop(true, true).hide();
    $('#' + $tab.attr('aria-controls')).fadeIn(speed);
    if (moveFocus) { $tab.trigger('focus'); }
  }

  $tabs.on('click', function () {
    select($tabs.index(this), false);
  });

  $tabs.on('keydown', function (event) {
    var index = $tabs.index(this);
    var last = $tabs.length - 1;
    var next = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') { next = index === last ? 0 : index + 1; }
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { next = index === 0 ? last : index - 1; }
    if (event.key === 'Home') { next = 0; }
    if (event.key === 'End') { next = last; }

    if (next !== null) {
      event.preventDefault();
      select(next, true);
    }
  });

  select(0, false);
});
