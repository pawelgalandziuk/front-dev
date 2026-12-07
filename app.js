const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll("nav a");

sections.forEach((section) => (section.hidden = true));
sections[0].hidden = false;

links.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    sections.forEach((section) => (section.hidden = true));
    const target = document.querySelector(this.getAttribute("href"));
    target.hidden = false;
  });
});

let count = 0;
const counterOutput = document.querySelector("#counter-value");

function updateCount(change) {
  count += change;
  counterOutput.textContent = count;
}

document
  .querySelector("#counter-decrease")
  .addEventListener("click", function () {
    updateCount(-1);
  });

document.querySelector("#counter-reset").addEventListener("click", function () {
  count = 0;
  counterOutput.textContent = count;
});

document
  .querySelector("#counter-increase")
  .addEventListener("click", function () {
    updateCount(1);
  });

document
  .querySelector("#counter-hide")
  .addEventListener("click", function (event) {
    console.log(event);
    const weekSixLink = document.querySelector(".week-six-demo");
    weekSixLink.hidden = true;
    console.log(weekSixLink);
  });

document
  .querySelector("#counter-show")
  .addEventListener("click", function (event) {
    console.log(event);
    const weekSixLink = document.querySelector(".week-six-demo");
    weekSixLink.hidden = false;
    console.log(weekSixLink);
  });

// document
//   .querySelector("#counter-hide")
//   .addEventListener("click", function (event) {
//     console.log(event);
//     const weekSixLink = document.querySelector(".week-six-demo");
//     const newElement = document.createElement("p");
//     newElement.textContent = "Show some text";
//     weekSixLink.append(newElement);
//   });
