document.addEventListener('DOMContentLoaded', () => {
  // === BACKGROUND CANVAS ===
  const canvas = document.getElementById('background-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;

  const resizeCanvas = () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class CircuitLine {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.length = Math.random() * 50 + 20;
      this.speed = Math.random() * 0.5 + 0.2;
      this.angle = Math.random() * Math.PI * 2;
    }

    draw() {
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      this.x += Math.cos(this.angle) * this.speed;
      this.y += Math.sin(this.angle) * this.speed;
      ctx.lineTo(this.x, this.y);
      ctx.strokeStyle = `rgba(0,255,234,${1 - this.length / 70})`; // ✅ Fixed template literal
      ctx.stroke();
      this.length--;
      if (this.length <= 0) this.reset();
    }
  }

  const circuits = Array.from({ length: 200 }, () => new CircuitLine());

  (function animate() {
    ctx.fillStyle = "rgba(13,13,13,0.05)";
    ctx.fillRect(0, 0, W, H);
    circuits.forEach(c => c.draw());
    requestAnimationFrame(animate);
  })();

  // === BRANCH LOGIC ===
  const coreTitle = document.getElementById('core-title');
  const coreInfo = document.getElementById('core-info');
  const coreAnim = document.getElementById('core-animation-container');
  const cards = document.querySelectorAll('.engineer-card');

  const branchData = {
    civil: {
      title: "Civil Engineering",
      info: "Civil Engineers design and construct buildings, bridges, and roads. 🏗️ They ensure safety, durability, and sustainable structures with modern materials and innovative techniques.",
      animation: "<div class='core-animation'></div>"
    },
    cse: {
      title: "Computer Science & Engineering",
      info: "CSE Engineers develop software, AI, ML, cloud systems, and cybersecurity. 💻 They are the architects of the digital world and technological advancement.",
      animation: "<div class='core-animation'></div>"
    },
    cse_ds: {
      title: "CSE (Data Science)",
      info: "Data Science Engineers analyze big data, build predictive models, and implement AI solutions. 📊 They turn complex data into actionable insights.",
      animation: "<div class='core-animation'></div>"
    },
    ee: {
      title: "Electrical Engineering",
      info: "Electrical Engineers design circuits, power systems, and renewable energy solutions. ⚡ They ensure electricity flows safely and efficiently across systems.",
      animation: "<div class='core-animation'></div>"
    },
    extc: {
      title: "Electronics & Telecommunication",
      info: "EXTC Engineers develop communication systems, networks, and IoT devices. 📡 They connect the world with high-speed and reliable solutions.",
      animation: "<div class='core-animation'></div>"
    },
    it: {
      title: "Information Technology",
      info: "IT Engineers manage software, networks, cloud systems, and enterprise solutions. 🌐 They ensure businesses operate smoothly, securely, and efficiently.",
      animation: "<div class='core-animation'></div>"
    }
  };

  // === TYPEWRITER EFFECT ===
  let typingInterval;

  function typeWriter(text, element) {
    clearInterval(typingInterval);
    element.innerHTML = '';
    let i = 0;
    typingInterval = setInterval(() => {
      element.innerHTML += text.charAt(i);
      i++;
      if (i >= text.length) clearInterval(typingInterval);
    }, 20);
  }

  // === CARD CLICK HANDLER ===
  cards.forEach(card => {
    card.addEventListener('click', () => {
      // Remove 'active' from all cards
      cards.forEach(c => c.classList.remove('active'));
      // Add 'active' to clicked card
      card.classList.add('active');

      const branch = card.dataset.branch;
      const data = branchData[branch];

      if (data) {
        coreTitle.textContent = data.title;
        typeWriter(data.info, coreInfo);
        coreAnim.innerHTML = data.animation;
      } else {
        coreTitle.textContent = "Unknown Branch";
        coreInfo.textContent = "No information available.";
        coreAnim.innerHTML = "";
      }
    });
  });
});
