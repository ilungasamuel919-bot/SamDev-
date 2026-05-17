function scrollToprojects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
        });
        }
        function toggleMenu() {  
            document.getElementById("nav").classList.toggle("active");
            }
            const text = "je suis Samuel ilunga - Développeur Web"
            let i = 0;

            functiontyping() {  
                if (i  < text.length) {
                    document.grtElementById("typing").innerHTML += text.charAt(i);
                    i++;
                    setTimeout(typing, 50);
             }
             
        }

        typing(;)
        const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 80; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3,
        dx: Math.random() - 0.5,
        dy: Math.random() - 0.5
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#00aaff";
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();
const hamburger = document.getElementById("hamburger");

const menu = document.getElementById("menu");

hamburger.onclick = () => {

    hamburger.classList.toggle("active");

    menu.classList.toggle("active");

}