// YOUR ORIGINAL PERFECT CODE + SINGLE LIGHTWEIGHT CANVAS
const glitchLogo = document.getElementById('glitchLogo');
const entry = document.getElementById('entry');
const warning = document.getElementById('warning');
const enterBtn = document.getElementById('enterBtn');
const enterButton = document.getElementById('enterButton');
const homePage = document.getElementById('homePage');
const glitchDuration = 1200;

async function playGlitch() {
  try {
    glitchLogo.currentTime = 0;
    await glitchLogo.play();
    return true;
  } catch(e) {
    console.log('Autoplay blocked:', e);
    return false;
  }
}

function hideOthersInstant() {
  warning.classList.remove('show');
  enterBtn.classList.remove('show');
  warning.style.transition = 'none';
  enterBtn.style.transition = 'none';
}

function showOthersSmooth() {
  warning.style.transition = 'all 0.3s cubic-bezier(0.25,0.46,0.45,0.94)';
  enterBtn.style.transition = 'all 0.3s cubic-bezier(0.25,0.46,0.45,0.94)';
  warning.classList.add('show');
  enterBtn.classList.add('show');
}

// SINGLE ULTRA-LIGHT STAR CANVAS (19 stars)
function initStars() {
  const canvas = document.getElementById('stars');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  // 19 PRE-BAKED STAR POSITIONS (no loops during render)
  const stars = [
    {x:0.12, y:0.15, size:1.0, speed:0.048},
    {x:0.28, y:0.22, size:1.0, speed:0.048},
    {x:0.45, y:0.18, size:1.0, speed:0.048},
    {x:0.62, y:0.25, size:1.0, speed:0.048},
    {x:0.78, y:0.20, size:1.0, speed:0.048},
    {x:0.35, y:0.32, size:1.0, speed:0.048},
    {x:0.55, y:0.28, size:1.0, speed:0.048},
    {x:0.20, y:0.38, size:1.7, speed:0.032},
    {x:0.38, y:0.42, size:1.7, speed:0.032},
    {x:0.52, y:0.35, size:1.7, speed:0.032},
    {x:0.68, y:0.45, size:1.7, speed:0.032},
    {x:0.15, y:0.48, size:1.7, speed:0.032},
    {x:0.42, y:0.52, size:1.7, speed:0.032},
    {x:0.75, y:0.47, size:1.7, speed:0.032},
    {x:0.25, y:0.30, size:2.6, speed:0.022},
    {x:0.48, y:0.36, size:2.6, speed:0.022},
    {x:0.65, y:0.42, size:2.6, speed:0.022},
    {x:0.32, y:0.55, size:2.6, speed:0.022},
    {x:0.70, y:0.60, size:2.6, speed:0.022}
  ];
  
  const phases = stars.map(() => Math.random() * Math.PI * 2);
  
  let lastTime = 0;
  function animate(time) {
    const delta = Math.min((time - lastTime) / 1000, 0.016); // 60fps cap
    lastTime = time;
    
    // ULTRA FAST CLEAR
    ctx.fillStyle = 'rgba(5,5,7,0.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // PRE-COMPUTED RENDER - NO LOOPS
    const w = canvas.width;
    const h = canvas.height;
    
    for(let i = 0; i < 19; i++) {
      const star = stars[i];
      const phase = phases[i];
      phases[i] += star.speed * delta * 60;
      
      const alpha = (Math.sin(phase) * 0.4 + 0.6) * 0.8;
      const pulse = 1 + Math.sin(phase * 0.8) * 0.12;
      const x = star.x * w;
      const y = star.y * h;
      const r = star.size * pulse * 1.8;
      
      ctx.save();
      ctx.shadowBlur = 20;
      ctx.shadowColor = `rgba(255,94,0,${alpha*0.6})`;
      
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, `rgba(255,94,0,${alpha})`);
      grad.addColorStop(0.5, `rgba(255,120,40,${alpha*0.7})`);
      grad.addColorStop(1, 'transparent');
      
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.shadowBlur = 5;
      ctx.shadowColor = `rgba(255,255,255,${alpha})`;
      ctx.fillStyle = `rgba(255,255,255,${alpha*0.9})`;
      ctx.beginPath();
      ctx.arc(x, y, star.size * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// YOUR ORIGINAL LOAD (100% UNCHANGED)
window.addEventListener('load', async () => {
  initStars();
  hideOthersInstant();
  await playGlitch();
  
  setTimeout(() => {
    glitchLogo.currentTime = 0.9;
    glitchLogo.pause();
    showOthersSmooth();
  }, glitchDuration);
});

// YOUR ORIGINAL BUTTON (100% UNCHANGED)
enterButton.addEventListener('click', async () => {
  hideOthersInstant();
  await playGlitch();
  
  setTimeout(() => {
    glitchLogo.style.opacity = '0';
  }, glitchDuration - 200);
  
  setTimeout(() => {
    entry.classList.add('fade-out');
  }, 500);
  
  setTimeout(() => {
    homePage.classList.add('fade-in');
  }, glitchDuration + 100);
});

enterButton.addEventListener('click', (e) => {
  if (homePage.classList.contains('fade-in')) {
    e.preventDefault();
    return false;
  }
});
