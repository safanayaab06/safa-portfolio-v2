/*
 * head.js - loaded in <head> before the page is drawn.
 * Adds a "js" class so CSS only collapses menus and project details when
 * JavaScript is actually available. Without it, everything stays readable.
 */
document.documentElement.classList.add('js');
