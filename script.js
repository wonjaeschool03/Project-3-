const circles1 = document.querySelectorAll(".circle1");
const circles2 = document.querySelectorAll(".circle2");
const house = document.querySelector("#house");
const intro = document.querySelector("#intro");
const text4 = document.querySelector("#text4");
const text5 = document.querySelector("#text5");
const santiago = document.querySelector("#santiago");
const chest = document.querySelector("#chest");
const pyramid = document.querySelector("#pyramid");
const bubble1 = document.querySelector("#bubble1");
const bubble2 = document.querySelector("#bubble2");
const bubble3 = document.querySelector("#bubble3");
const bubble4 = document.querySelector("#bubble4");
const bubble5 = document.querySelector("#bubble5");

function onScroll() {
  const threshold = window.innerHeight;

  const past100 = window.scrollY >= threshold;
  const past200 = window.scrollY >= threshold * 2;
  const past300 = window.scrollY >= threshold * 3;
  const past400 = window.scrollY >= threshold * 4;
  const past500 = window.scrollY >= threshold * 5 - 1;

  if (past100 == false) {
    intro.style.opacity = "1";
  } else {
    intro.style.opacity = "0";
  }

  if (past100 == true) {
    santiago.style.opacity = "1";
  } else {
    santiago.style.opacity = "0";
  }

  if (past100 == true && past200 == false) {
    bubble1.style.opacity = "1";
  } else {
    bubble1.style.opacity = "0";
  }

  if ((past100 == true && past200 == false) || past500 == true) {
    chest.style.opacity = "1";
  } else {
    chest.style.opacity = "0";
  }

  if (past200 == true && past300 == false) {
    bubble2.style.opacity = "1";
  } else {
    bubble2.style.opacity = "0";
  }

  if (past300 == true && past400 == false) {
    bubble3.style.opacity = "1";
  } else {
    bubble3.style.opacity = "0";
  }

  if (past200 == true && past400 == false) {
    pyramid.style.opacity = "1";
  } else {
    pyramid.style.opacity = "0";
  }

  if (past400 == true && past500 == false) {
    text4.style.opacity = "1";
    bubble4.style.opacity = "1";
  } else {
    text4.style.opacity = "0";
    bubble4.style.opacity = "0";
  }

  if (past500 == true) {
    text5.style.opacity = "1";
    bubble5.style.opacity = "1";
  } else {
    text5.style.opacity = "0";
    bubble5.style.opacity = "0";
  }

  if (past100 == false || past400 == true) {
    house.style.opacity = "1";
  } else {
    house.style.opacity = "0";
  }

  const atPyramids = past200 == true && past300 == false;

  circles1.forEach((c) => c.classList.toggle("dusk", atPyramids));
  circles2.forEach((c) => c.classList.toggle("dusk", atPyramids));
}

window.addEventListener("scroll", onScroll);

onScroll();