const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

let width, height;
let stars = [];
let particles = [];
let mouse = { x: -1000, y: -1000 };
let angle = 0;

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  stars = [];

  for (let i = 0; i < 250; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005
    });
  }
}

function drawStars() {
  stars.forEach(star => {
    star.alpha += star.speed;

    const glow = (Math.sin(star.alpha) + 1) / 2;

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(220, 200, 255, ${glow})`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#a855f7";
    ctx.fill();
    ctx.shadowBlur = 0;
  });
}

function drawGalaxy() {
  const cx = width / 2;
  const cy = height / 2;

  const gradient = ctx.createRadialGradient(
    cx, cy, 0,
    cx, cy, Math.min(width, height) * 0.42
  );

  gradient.addColorStop(0, "rgba(190,130,255,0.20)");
  gradient.addColorStop(0.3, "rgba(110,60,200,0.13)");
  gradient.addColorStop(1, "rgba(20,5,50,0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let arm = 0; arm < 3; arm++) {
    for (let i = 0; i < 180; i++) {
      const distance = Math.random() * 1;

      const radius = distance * Math.min(width, height) * 0.35;

      const theta =
        distance * 5 + angle + arm * (Math.PI * 2 / 3);

      const spread = (Math.random() - 0.5) * 0.6;

      const x = cx + Math.cos(theta + spread) * radius;
      const y = cy + Math.sin(theta + spread) * radius * 0.55;

      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 1.3, 0, Math.PI * 2);

      ctx.fillStyle = `rgba(200,160,255,${1 - distance})`;
      ctx.fill();
    }
  }
}

function createBurst(x, y) {
  for (let i = 0; i < 35; i++) {
    const direction = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 1;

    particles.push({
      x, y,
      vx: Math.cos(direction) * speed,
      vy: Math.sin(direction) * speed,
      life: 1
    });
  }
}

function drawParticles() {
  particles.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.015;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(220,180,255,${p.life})`;
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(index, 1);
    }
  });
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  angle += 0.002;

  drawGalaxy();
  drawStars();

  // Light follows the mouse
  const glow = ctx.createRadialGradient(
    mouse.x, mouse.y, 0,
    mouse.x, mouse.y, 120
  );

  glow.addColorStop(0, "rgba(170,100,255,0.15)");
  glow.addColorStop(1, "rgba(170,100,255,0)");

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  drawParticles();

  requestAnimationFrame(animate);
}

window.addEventListener("resize", resize);

window.addEventListener("pointermove", event => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

window.addEventListener("pointerdown", event => {
  createBurst(event.clientX, event.clientY);
});

document.getElementById("exploreBtn").addEventListener("click", () => {
  createBurst(width / 2, height / 2);
});

resize();
animate();
// EXPLORE THE UNIVERSE
const exploreBtn = document.getElementById("exploreBtn");
const universeSection = document.getElementById("universeSection");
const backBtn = document.getElementById("backBtn");
const welcomeContent = document.querySelector(".content");

exploreBtn.addEventListener("click", () => {
  welcomeContent.style.display = "none";
  universeSection.classList.remove("hidden");
  universeSection.style.display = "block";
  document.body.style.overflow = "auto";
});

backBtn.addEventListener("click", () => {
  universeSection.style.display = "none";
  universeSection.classList.add("hidden");
  welcomeContent.style.display = "flex";
  document.body.style.overflow = "hidden";
});

// ===== INTERACTIVE PLANETS =====

const planetData = {
  mercury: {
    name: "☿ Mercury",
    description: "Mercury is the smallest planet in our Solar System and the closest planet to the Sun. Despite its proximity to the Sun, it is not the hottest planet."
  },

  venus: {
    name: "🟠 Venus",
    description: "Venus is the hottest planet in our Solar System. Its thick atmosphere traps heat, creating an extreme greenhouse effect."
  },

  earth: {
    name: "🌍 Earth",
    description: "Earth is our home planet. It is the only known world to support life, with liquid water covering most of its surface."
  },

  saturn: {
    name: "🪐 Saturn",
    description: "Saturn is famous for its magnificent rings, made mostly of countless pieces of ice and rock. It is a giant planet made primarily of hydrogen and helium."
  }
    
  mars: {
    name: "🔴 Mars",
    description: "Mars is known as the Red Planet because of iron minerals in its soil. It has the largest volcano in the Solar System, Olympus Mons, and evidence of ancient flowing water."
  },

  jupiter: {
    name: "🟤 Jupiter",
    description: "Jupiter is the largest planet in our Solar System. It has a giant storm called the Great Red Spot, which has been raging for centuries. Jupiter also has many fascinating moons."
  },

  uranus: {
    name: "🩵 Uranus",
    description: "Uranus is an ice giant with a beautiful blue-green color caused by methane in its atmosphere. It rotates on its side, making its seasons extremely unusual."
  },

  neptune: {
    name: "🔵 Neptune",
    description: "Neptune is the eighth and most distant planet from the Sun. It is a cold, deep-blue ice giant with incredibly powerful winds."
  }
};

const planetCards = document.querySelectorAll(".planet-card");
const planetInfo = document.getElementById("planetInfo");
const planetName = document.getElementById("planetName");
const planetDescription = document.getElementById("planetDescription");

planetCards.forEach(card => {
  card.addEventListener("click", () => {
    const selectedPlanet = card.dataset.planet;
    const information = planetData[selectedPlanet];

    if (!information) return;

    planetName.textContent = information.name;
    planetDescription.textContent = information.description;

    planetInfo.classList.remove("hidden");

    planetInfo.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
});
