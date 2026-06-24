let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active'); 
}

const messages = [
    "PYTHON",
    "FULL STACK LEARNER",
    
];

let index = 0;

function changeText() {
    document.getElementById("text").innerHTML = messages[index];
    index = (index + 1) % messages.length; // Loop forever
}
changeText();
setInterval(changeText, 1000);


/*gold text*/ 

const text = document.getElementById("goldText");

setInterval(() => {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.innerHTML = "✦";

    const rect = text.getBoundingClientRect();

    sparkle.style.left =
        rect.left + Math.random() * rect.width + "px";
    sparkle.style.top =
        rect.top + Math.random() * rect.height + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1000);
}, 100);



 const sr=ScrollReveal({
     reset: true,
     distance: '50px',
     duration: 2000,
     delay: 200
});

sr.reveal('.hero-text, .heading', { origin: 'top' });
sr.reveal('.hero-img,.social-media, .edu-container, .skill-card, .project-card,.contact form', { origin: 'bottom' });
sr.reveal('.hero-text h1, .about-img', { origin: 'left' });
sr.reveal('.hero-text h3, .about-content', { origin: 'right' });

