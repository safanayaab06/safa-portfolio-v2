/*
 * projects.js - category filtering and expandable details on projects.html.
 */
jQuery(function ($) {
  'use strict';

  var $projects = $('.project');
  var $filters = $('.filter');
  var $status = $('#filter-status');
  var speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260;

  /* ---------- Category filtering ---------- */
  function applyFilter(category) {
    $filters.each(function () {
      $(this).attr('aria-pressed', String($(this).data('filter') === category));
    });

    // Each project lists its categories in data-category, separated by spaces
    var $matches = $projects.filter(function () {
      var categories = String($(this).data('category')).split(' ');
      return category === 'all' || categories.indexOf(category) !== -1;
    });

    $projects.stop(true, true).hide();
    $matches.fadeIn(speed);
    $status.text('Showing ' + $matches.length + ' of ' + $projects.length + ' projects');
  }

  $filters.on('click', function () {
    applyFilter($(this).data('filter'));
  });

  /* ---------- Expandable details ---------- */
  function setOpen($project, open) {
    var $button = $project.find('.details-toggle');
    $button.attr('aria-expanded', String(open));
    $button.find('.details-label').text(open ? 'Hide details' : 'Show details');
    var $details = $project.find('.project-details').stop(true, true);
    if (open) {
      $details.slideDown(speed);
    } else {
      $details.slideUp(speed);
    }
  }

  $('.details-toggle').on('click', function () {
    var $button = $(this);
    setOpen($button.closest('.project'), $button.attr('aria-expanded') !== 'true');
  });

  /* ---------- Links such as projects.html#atmosiq open that project ---------- */
  function openFromHash() {
    var id = window.location.hash.slice(1);
    var $target = $projects.filter(function () { return this.id === id; });
    if (!$target.length) { return; }
    applyFilter('all');
    setOpen($target, true);
    $target[0].scrollIntoView();
  }

  $(window).on('hashchange', openFromHash);
  openFromHash();
});
