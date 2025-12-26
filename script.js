

function sendMessage(e) {
  e.preventDefault();
  const btn = document.querySelector(".btn-send");
  btn.innerHTML = "Mengirim...";
  btn.disabled = true;

  // Efek animasi sukses kirim
  setTimeout(() => {
    alert("✅ Pesan Anda telah terkirim! Terima kasih 🙌");
    e.target.reset();
    btn.innerHTML = "Kirim Sekarang 🚀";
    btn.disabled = false;
  }, 1500);
}


// SHOW SECTIONS
function showSection(id) {
  document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
  const target = document.getElementById(id);
  target.classList.add("active");
  target.style.animation = "fadeIn 1s ease";
}

// STAR BACKGROUND
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2,
    speed: Math.random() * 0.5
  }));
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  stars.forEach(s => {
    s.y += s.speed;
    if (s.y > canvas.height) s.y = 0;
    ctx.fillRect(s.x, s.y, s.size, s.size);
  });
  requestAnimationFrame(animate);
}

window.addEventListener("resize", resize);
resize();
animate();

// PARALLAX & SCROLL FADE-IN
window.addEventListener("scroll", () => {
  const skills = document.querySelectorAll(".skill");
  skills.forEach(skill => {
    const speed = skill.getAttribute("data-speed");
    const y = window.scrollY / speed;
    skill.style.transform = `translateY(${y}px)`;
  });
});

const fadeItems = document.querySelectorAll(".fade-item");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.2 });

fadeItems.forEach(item => observer.observe(item));

// ====== TYPING EFFECT ======
const roles = [
  "Web Developer 💻",
  "UI/UX Designer 🎨",
  "Creative Thinker 💡",
  "Problem Solver 🚀"
];

let currentRole = 0;
let currentChar = 0;
const typedElement = document.getElementById("typed");
const cursor = document.querySelector(".cursor");

function typeText() {
  if (currentChar < roles[currentRole].length) {
    typedElement.textContent += roles[currentRole].charAt(currentChar);
    currentChar++;
    setTimeout(typeText, 100); // kecepatan mengetik
  } else {
    setTimeout(eraseText, 1500); // jeda sebelum menghapus
  }
}

function eraseText() {
  if (currentChar > 0) {
    typedElement.textContent = roles[currentRole].substring(0, currentChar - 1);
    currentChar--;
    setTimeout(eraseText, 50); // kecepatan hapus
  } else {
    currentRole = (currentRole + 1) % roles.length;
    setTimeout(typeText, 500);
  }
}

// Jalankan efek setelah halaman termuat
window.addEventListener("load", () => {
  typeText();
});

// DATA DETAIL SKILL
const skillDetails = {
  "Web Development": {
    desc: "Saya mengembangkan website modern menggunakan HTML, CSS, JavaScript, termasuk animasi interaktif dan tampilan responsif.",
    images: ["web1.jpg", "web2.jpg", "web3.jpg"]
  },
  "Creative Design": {
    desc: "Saya membuat desain visual untuk brand, UI/UX, dan konten digital menggunakan Canva, Photoshop, dan Figma.",
    images: ["design1.webp", "design2.webp", "design3.webp"]
  },
  "Technical Support": {
    desc: "Menangani troubleshooting software & hardware, instalasi sistem, optimasi perangkat, serta konsultasi teknis.",
    images: ["support1.webp", "support2.webp"]
  },
  "Digital Marketing": {
    desc: "Membuat strategi marketing digital, analisis insight, SEO basic, dan pengelolaan konten sosial media.",
    images: ["dm1.webp", "dm2.webp", "dm3.webp"]
  }
};

// EVENT CLICK BOX SKILL
document.querySelectorAll('.skill').forEach(skillBox => {
  skillBox.addEventListener('click', function() {

    const title = this.querySelector("h3").innerText;
    const detail = skillDetails[title];

    // Set Title & Description
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDesc").innerText = detail.desc;

    // Set Gallery
    const gallery = document.getElementById("modalGallery");
    gallery.innerHTML = "";
    detail.images.forEach(img => {
      gallery.innerHTML += `<img src="${img}" alt="gambar ${title}">`;
    });

    // Show Modal
    document.getElementById("skillModal").style.display = "flex";
  });
});

// CLOSE MODAL
function closeModal() {
  document.getElementById("skillModal").style.display = "none";
}

// Close by clicking outside
window.addEventListener("click", function(e) {
  const modal = document.getElementById("skillModal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
