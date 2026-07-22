const text = document.querySelector(".hero h2");

const roles = [
    "Web Developer",
    "Frontend Developer",
    "CSE Student"
];

let index = 0;

setInterval(() => {
    index = (index + 1) % roles.length;
    text.textContent = roles[index];
}, 2000); script.js
