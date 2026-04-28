'use strict';

const $navbar = document.querySelector('[data-navbar]');
const $navToggler = document.querySelector('[data-nav-toggle]'); 

$navToggler.addEventListener('click', () => {
  $navbar.classList.toggle('active');
});

const $header = document.querySelector('[data-header]');

window.addEventListener('scroll', () => {
  $header.classList[window.scrollY > 50 ? 'add' : 'remove']('active');
});

const favBtns = document.querySelectorAll(".fav-btn");

favBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
  });
});