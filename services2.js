
  
        // const canvas = document.getElementById("canvas");
        // const ctx = canvas.getContext("2d");
        // const container = canvas.parentElement;

        // canvas.width = container.clientWidth;
        // canvas.height = container.clientHeight;

        // let particles = [];
        // const mouse = { x: null, y: null };

        // // Resize canvas with container
        // window.addEventListener("resize", () => {
        //     canvas.width = container.clientWidth;
        //     canvas.height = container.clientHeight;
        // });

        // // Mouse position
        // container.addEventListener("mousemove", (e) => {
        //     const rect = container.getBoundingClientRect();
        //     mouse.x = e.clientX - rect.left;
        //     mouse.y = e.clientY - rect.top;
        // });

        // // Click → add more nodes
        // container.addEventListener("click", (e) => {
        //     const rect = container.getBoundingClientRect();
        //     for (let i = 0; i < 5; i++) {
        //         let angle = Math.random() * Math.PI * 2;
        //         let speed = 1 + Math.random();
        //         particles.push(new Particle(
        //             e.clientX - rect.left,
        //             e.clientY - rect.top,
        //             Math.cos(angle) * speed,
        //             Math.sin(angle) * speed
        //         ));
        //     }
        // });

        // class Particle {
        //     constructor(x, y, speedX, speedY) {
        //         this.x = x || Math.random() * canvas.width;
        //         this.y = y || Math.random() * canvas.height;
        //         this.speedX = speedX || (Math.random() - 0.5) * 1;
        //         this.speedY = speedY || (Math.random() - 0.5) * 1;
        //     }

        //     update() {
        //         this.x += this.speedX;
        //         this.y += this.speedY;

        //         // Slow down
        //         this.speedX *= 0.995;
        //         this.speedY *= 0.995;

        //         // Bounce edges
        //         if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        //         if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        //     }
        // }

        // // Draw lines between particles
        // function connect() {
        //     for (let a = 0; a < particles.length; a++) {
        //         for (let b = a; b < particles.length; b++) {
        //             let dx = particles[a].x - particles[b].x;
        //             let dy = particles[a].y - particles[b].y;
        //             let dist = Math.sqrt(dx * dx + dy * dy);
        //             if (dist < 120) {
        //                 ctx.strokeStyle = "rgba(0,234,255," + (1 - dist / 120) + ")";
        //                 ctx.lineWidth = 0.8;
        //                 ctx.beginPath();
        //                 ctx.moveTo(particles[a].x, particles[a].y);
        //                 ctx.lineTo(particles[b].x, particles[b].y);
        //                 ctx.stroke();
        //             }
        //         }
        //     }
        // }

        // function init() {
        //     for (let i = 0; i < 60; i++) {
        //         particles.push(new Particle());
        //     }
        // }

        // function animate() {
        //     ctx.clearRect(0, 0, canvas.width, canvas.height);
        //     particles.forEach(p => p.update());
        //     connect();
        //     requestAnimationFrame(animate);
        // }

        // init();
        // animate();
    



        
//         const canvas = document.getElementById("canvas");
// const ctx = canvas.getContext("2d");
// const container = canvas.parentElement;

// canvas.width = container.clientWidth;
// canvas.height = container.clientHeight;

// let particles = [];
// const mouse = { x: null, y: null };

// // Resize canvas
// window.addEventListener("resize", () => {
//     canvas.width = container.clientWidth;
//     canvas.height = container.clientHeight;
// });

// // Mouse position
// container.addEventListener("mousemove", (e) => {
//     const rect = container.getBoundingClientRect();
//     mouse.x = e.clientX - rect.left;
//     mouse.y = e.clientY - rect.top;
// });

// // Click → add new particles
// container.addEventListener("click", (e) => {
//     const rect = container.getBoundingClientRect();
//     for (let i = 0; i < 5; i++) {
//         let angle = Math.random() * Math.PI * 2;
//         let speed = 1.5;
//         particles.push(new Particle(
//             e.clientX - rect.left,
//             e.clientY - rect.top,
//             Math.cos(angle) * speed,
//             Math.sin(angle) * speed
//         ));
//     }
// });

// class Particle {
//     constructor(x, y, speedX, speedY) {
//         this.x = x || Math.random() * canvas.width;
//         this.y = y || Math.random() * canvas.height;

//         // Constant speed
//         this.speedX = speedX || (Math.random() - 0.5) * 2;
//         this.speedY = speedY || (Math.random() - 0.5) * 2;

//         this.size = 2;
//     }

//     update() {
//         this.x += this.speedX;
//         this.y += this.speedY;

//         // Bounce left & right
//         if (this.x <= 0 || this.x >= canvas.width) {
//             this.speedX *= -1;
//         }

//         // Bounce top & bottom
//         if (this.y <= 0 || this.y >= canvas.height) {
//             this.speedY *= -1;
//         }

//         // Draw particle
//         ctx.fillStyle = "#00eaff";
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//         ctx.fill();
//     }
// }

// // Connect lines
// function connect() {
//     for (let a = 0; a < particles.length; a++) {
//         for (let b = a + 1; b < particles.length; b++) {
//             let dx = particles[a].x - particles[b].x;
//             let dy = particles[a].y - particles[b].y;
//             let dist = Math.sqrt(dx * dx + dy * dy);

//             if (dist < 120) {
//                 ctx.strokeStyle = "rgba(0,234,255," + (1 - dist / 120) + ")";
//                 ctx.lineWidth = 0.8;
//                 ctx.beginPath();
//                 ctx.moveTo(particles[a].x, particles[a].y);
//                 ctx.lineTo(particles[b].x, particles[b].y);
//                 ctx.stroke();
//             }
//         }
//     }
// }

// function init() {
//     particles = [];
//     for (let i = 0; i < 60; i++) {
//         particles.push(new Particle());
//     }
// }

// function animate() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     particles.forEach(p => p.update());
//     connect();
//     requestAnimationFrame(animate);
// }

// init();
// animate();





// const canvas = document.getElementById("canvas");
// const ctx = canvas.getContext("2d");
// const container = canvas.parentElement;

// canvas.width = container.clientWidth;
// canvas.height = container.clientHeight;

// let particles = [];

// // Resize canvas
// window.addEventListener("resize", () => {
//     canvas.width = container.clientWidth;
//     canvas.height = container.clientHeight;
//     init();
// });

// class Particle {
//     constructor(x, y, speedX, speedY) {
//         this.x = x || Math.random() * canvas.width;
//         this.y = y || Math.random() * canvas.height;

//         this.speedX = speedX || (Math.random() - 0.5) * 1;
//         this.speedY = speedY || (Math.random() - 0.5) * 1;

//         this.size = 3; // 🔥 Bigger nodes
//     }

//     update() {
//         this.x += this.speedX;
//         this.y += this.speedY;

//         // Remove slow down for constant movement
//         // this.speedX *= 0.995;
//         // this.speedY *= 0.995;

//         // Bounce edges
//         if (this.x <= 0 || this.x >= canvas.width) this.speedX *= -1;
//         if (this.y <= 0 || this.y >= canvas.height) this.speedY *= -1;

//         this.draw();
//     }

//     draw() {
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//         ctx.fillStyle = "#00eaff";
//         ctx.fill();
//     }
// }

// // Draw lines
// function connect() {
//     for (let a = 0; a < particles.length; a++) {
//         for (let b = a + 1; b < particles.length; b++) {
//             let dx = particles[a].x - particles[b].x;
//             let dy = particles[a].y - particles[b].y;
//             let dist = Math.sqrt(dx * dx + dy * dy);

//             // 🔥 Increase distance for fuller look
//             if (dist < 140) {
//                 ctx.strokeStyle = "rgba(0,234,255," + (1 - dist / 140) + ")";
//                 ctx.lineWidth = 1;
//                 ctx.beginPath();
//                 ctx.moveTo(particles[a].x, particles[a].y);
//                 ctx.lineTo(particles[b].x, particles[b].y);
//                 ctx.stroke();
//             }
//         }
//     }
// }

// function init() {
//     particles = [];

//     // 🔥 Increase particle count for full screen density
//     const numberOfParticles = 200;

//     for (let i = 0; i < numberOfParticles; i++) {
//         particles.push(new Particle());
//     }
// }

// function animate() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     particles.forEach(p => p.update());
//     connect();

//     requestAnimationFrame(animate);
// }

// init();
// animate();



// const canvas = document.getElementById("canvas");
// const ctx = canvas.getContext("2d");
// const container = canvas.parentElement;

// canvas.width = container.clientWidth;
// canvas.height = container.clientHeight;

// let particles = [];

// // Resize
// window.addEventListener("resize", () => {
//     canvas.width = container.clientWidth;
//     canvas.height = container.clientHeight;
// });

// // Double Click → Split effect
// container.addEventListener("dblclick", (e) => {
//     const rect = container.getBoundingClientRect();
//     const clickX = e.clientX - rect.left;
//     const clickY = e.clientY - rect.top;

//     // Har double click par 8 new nodes
//     for (let i = 0; i < 8; i++) {
//         let angle = Math.random() * Math.PI * 2;
//         let speed = 2 + Math.random() * 2;

//         particles.push(new Particle(
//             clickX,
//             clickY,
//             Math.cos(angle) * speed,
//             Math.sin(angle) * speed
//         ));
//     }
// });

// class Particle {
//     constructor(x, y, speedX, speedY) {
//         this.x = x || Math.random() * canvas.width;
//         this.y = y || Math.random() * canvas.height;

//         this.speedX = speedX || (Math.random() - 0.5) * 1;
//         this.speedY = speedY || (Math.random() - 0.5) * 1;

//         this.size = 3;
//     }

//     update() {
//         this.x += this.speedX;
//         this.y += this.speedY;

//         // Bounce
//         if (this.x <= 0 || this.x >= canvas.width) this.speedX *= -1;
//         if (this.y <= 0 || this.y >= canvas.height) this.speedY *= -1;

//         this.draw();
//     }

//     draw() {
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//         ctx.fillStyle = "#00eaff";
//         ctx.fill();
//     }
// }

// // Connect lines
// function connect() {
//     for (let a = 0; a < particles.length; a++) {
//         for (let b = a + 1; b < particles.length; b++) {

//             let dx = particles[a].x - particles[b].x;
//             let dy = particles[a].y - particles[b].y;
//             let dist = Math.sqrt(dx * dx + dy * dy);

//             if (dist < 140) {
//                 ctx.strokeStyle = "rgba(0,234,255," + (1 - dist / 140) + ")";
//                 ctx.lineWidth = 1;
//                 ctx.beginPath();
//                 ctx.moveTo(particles[a].x, particles[a].y);
//                 ctx.lineTo(particles[b].x, particles[b].y);
//                 ctx.stroke();
//             }
//         }
//     }
// }

// function init() {
//     particles = [];

//     // Starting density
//     for (let i = 0; i < 150; i++) {
//         particles.push(new Particle());
//     }
// }

// function animate() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     particles.forEach(p => p.update());
//     connect();

//     requestAnimationFrame(animate);
// }

// init();
// animate();



const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const container = canvas.parentElement;

canvas.width = container.clientWidth;
canvas.height = container.clientHeight;

let particles = [];

// Responsive resize
window.addEventListener("resize", () => {
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
});

// Click → Add nodes (professional split style)
container.addEventListener("click", (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    for (let i = 0; i < 6; i++) {
        let angle = Math.random() * Math.PI * 2;
        let speed = 1.5 + Math.random();

        particles.push(new Particle(
            x,
            y,
            Math.cos(angle) * speed,
            Math.sin(angle) * speed
        ));
    }
});

class Particle {
    constructor(x, y, speedX, speedY) {
        this.x = x ?? Math.random() * canvas.width;
        this.y = y ?? Math.random() * canvas.height;
        this.speedX = speedX ?? (Math.random() - 0.5) * 0.8;
        this.speedY = speedY ?? (Math.random() - 0.5) * 0.8;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Smooth bounce
        if (this.x <= 0 || this.x >= canvas.width) this.speedX *= -1;
        if (this.y <= 0 || this.y >= canvas.height) this.speedY *= -1;
    }
}

// Draw connecting lines only (NO dots visible)
function connect() {
    for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {

            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let distance = dx * dx + dy * dy;

            // Using squared distance (faster performance)
            if (distance < 150 * 150) {
                let opacity = 1 - Math.sqrt(distance) / 150;

                ctx.strokeStyle = `rgba(0, 234, 255, ${opacity * 0.6})`;
                ctx.lineWidth = 0.7;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }
}

function init() {
    particles = [];
    const count = 100; // Professional balanced density

    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => p.update());
    connect();

    requestAnimationFrame(animate);
}

init();
animate();








