/*
 * contact.js - client-side validation for the contact form.
 *
 * This site has no server, so nothing is transmitted by the form. A valid
 * message is turned into a "mailto:" link that opens the visitor's own email
 * app, where they choose whether to send it.
 */
jQuery(function ($) {
  'use strict';

  var EMAIL_TO = 'safanayaab06@gmail.com';
  var MESSAGE_LIMIT = 1000;

  var $form = $('#contact-form');
  var $ready = $('#ready');
  var $summary = $('#form-summary');

  // One rule per field: return an error message, or an empty string if valid
  var rules = {
    name: function (value) {
      if (!value) { return 'Enter your name.'; }
      if (value.length < 2) { return 'Your name needs at least 2 characters.'; }
      return '';
    },
    email: function (value) {
      if (!value) { return 'Enter your email address.'; }
      if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(value)) {
        return 'Enter a valid email address, such as name@example.com.';
      }
      return '';
    },
    subject: function (value) {
      if (!value) { return 'Enter a subject.'; }
      if (value.length < 3) { return 'The subject needs at least 3 characters.'; }
      return '';
    },
    message: function (value) {
      if (!value) { return 'Write a message.'; }
      if (value.length < 10) { return 'Your message needs at least 10 characters.'; }
      if (value.length > MESSAGE_LIMIT) { return 'Keep your message under ' + MESSAGE_LIMIT + ' characters.'; }
      return '';
    }
  };

  function valueOf(field) {
    return String($('#' + field).val()).trim();
  }

  function validate(field) {
    var error = rules[field](valueOf(field));
    var $input = $('#' + field);
    $input.attr('aria-invalid', String(Boolean(error)));
    $input.closest('.field').toggleClass('has-error', Boolean(error));
    $('#' + field + '-error').text(error);
    return !error;
  }

  // Check a field when the visitor leaves it, then live while they fix it
  $form.on('blur', 'input, textarea', function () {
    if (valueOf(this.id)) { validate(this.id); }
  });

  $form.on('input', 'input, textarea', function () {
    if ($(this).closest('.field').hasClass('has-error')) { validate(this.id); }
    $ready.hide(); // the prepared email is out of date once anything changes
    $summary.text('');
  });

  $('#message').on('input', function () {
    $('#message-count').text(this.value.length + ' of ' + MESSAGE_LIMIT + ' characters');
  });

  $form.on('submit', function (event) {
    event.preventDefault();

    var invalid = $.grep(Object.keys(rules), function (field) {
      return !validate(field);
    });

    if (invalid.length) {
      $ready.hide();
      $summary.text(invalid.length === 1
        ? 'Fix the highlighted field, then try again.'
        : 'Fix the ' + invalid.length + ' highlighted fields, then try again.');
      $('#' + invalid[0]).trigger('focus');
      return;
    }

    var subject = valueOf('subject');
    var body = valueOf('message') + '\n\nFrom: ' + valueOf('name') + '\nReply to: ' + valueOf('email');

    $summary.text('');
    $('#mail-link').attr('href', 'mailto:' + EMAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body));
    $('#preview').text('To: ' + EMAIL_TO + '\nSubject: ' + subject + '\n\n' + body);
    $('#copy-status').text('');
    $ready.fadeIn(200);
    $('#ready-title').trigger('focus');
  });

  /* ---------- Copy button, for visitors without an email app ---------- */
  function fallbackCopy(text) {
    var $helper = $('<textarea readonly></textarea>').val(text).css({ position: 'fixed', top: 0, opacity: 0 }).appendTo('body');
    $helper[0].select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
    $helper.remove();
    return copied;
  }

  function report(copied) {
    $('#copy-status').text(copied
      ? 'Copied. Paste it into any email to send it.'
      : 'Copying was blocked. Select the text above and copy it.');
  }

  $('#copy-message').on('click', function () {
    var text = $('#preview').text();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { report(true); },
        function () { report(fallbackCopy(text)); }
      );
    } else {
      report(fallbackCopy(text));
    }
  });
});
