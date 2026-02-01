function startRoseRain() {
    const container = document.getElementById('roseRain');
  
    setInterval(() => {
      const petal = document.createElement('div');
      petal.className = 'petal';
  
      const size = Math.random() * 20 + 20;
      petal.style.width = size + 'px';
      petal.style.height = size + 'px';
  
      petal.style.left = Math.random() * 100 + '%';
  
      const duration = Math.random() * 6 + 6;
      petal.style.animationDuration = duration + 's';
  
      container.appendChild(petal);
  
      // cleanup
      setTimeout(() => petal.remove(), duration * 1000);
    }, 300); // spawn rate 🌹
  }
  
  
document.addEventListener('DOMContentLoaded', () => {
      
    const startOverlay = document.getElementById('startOverlay');
const card = document.querySelector('.card');
const music = document.getElementById('bgMusic');

function startExperience() {
  // Start music (browser-approved)
  music.volume = 0.5;
  music.play().catch(err => console.error(err));

  // Hide overlay
  startOverlay.style.opacity = '0';
  startOverlay.style.pointerEvents = 'none';

  // Reveal card
  setTimeout(() => {
    startOverlay.remove();
    card.classList.add('show');
  }, 600);
}

// One single trusted gesture
startOverlay.addEventListener('click', startExperience);

  let unlocked = false;

  function unlockAudio() {
    if (unlocked) return;
    unlocked = true;

    music.volume = 0.5;
    music.play()
      .then(() => console.log('Music playing 🎵'))
      .catch(err => console.error(err));

    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('keydown', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
  }

  // 🔒 Chrome-approved gestures
  document.addEventListener('click', unlockAudio);
  document.addEventListener('keydown', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);
    
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    yesBtn.addEventListener('click', () => {
        const card = document.querySelector('.card');
      
        card.innerHTML = `
          <p class="response">
            That's wonderful news. The readers of Horse and Hound will be relieved.
          </p>
      
          <img src="hug.png" alt="Cute hug" class="love-img">
        `;
      
        startRoseRain(); // or startSakuraRain()
      });
      
      
    // 'No' button: continuously evade the cursor with large shifts
    noBtn.style.transition = 'transform 260ms ease-out';
  
    // store the button's original center so transforms are clamped against viewport
    const baseRect = noBtn.getBoundingClientRect();
    const baseCenterX = baseRect.left + baseRect.width / 2;
    const baseCenterY = baseRect.top + baseRect.height / 2;
    const halfW = baseRect.width / 2;
    const halfH = baseRect.height / 2;
  
    // remember original label; cycle through labels on successive evasions (looped)
    const originalLabel = noBtn.textContent || 'No';
    const labelSequence = ['HOW DARE YOU😡', 'FUCK YOU🖕', 'MAR DUNGI TUJHE🤬☠️' , 'TU TOH GAYA🤕❤️‍🩹' , 'TU MILL MUJHE👿' , 'I WILL KILL YOU☠️💀' , 'CHUTIYE😠👺'];
    let labelStage = 0; // which label index to set on next successful evade
  
    let tx = 0, ty = 0;
  
    function tryEvade(e) {
      const mx = e.clientX;
      const my = e.clientY;
      const curCenterX = baseCenterX + tx;
      const curCenterY = baseCenterY + ty;
      const dist = Math.hypot(mx - curCenterX, my - curCenterY);
      const threshold = 180; // when cursor is this close, move the button
      if (dist < threshold) {
        // set the next label in sequence and wrap around (repeat)
        noBtn.textContent = labelSequence[labelStage % labelSequence.length];
        labelStage = (labelStage + 1) % labelSequence.length;
  
        // generate a large random shift
        const maxX = Math.max(window.innerWidth * 0.5, 320);
        const maxY = Math.max(window.innerHeight * 0.45, 200);
        const shiftX = (Math.random() * (maxX)) - (maxX * 0.5);
        const shiftY = (Math.random() * (maxY)) - (maxY * 0.5);
  
        // desired new center before clamping
        let desiredX = curCenterX + shiftX;
        let desiredY = curCenterY + shiftY;
  
        // clamp so button remains fully inside viewport (with small margin)
        const margin = 12;
        desiredX = Math.max(desiredX, halfW + margin);
        desiredX = Math.min(desiredX, window.innerWidth - halfW - margin);
        desiredY = Math.max(desiredY, halfH + margin + 20);
        desiredY = Math.min(desiredY, window.innerHeight - halfH - margin - 8);
  
        // update tx/ty relative to base center
        tx = desiredX - baseCenterX;
        ty = desiredY - baseCenterY;
        noBtn.style.transform = `translate(${tx}px, ${ty}px)`;
      }
    }
  
    // Listen on document so approaching from any direction triggers movement
    document.addEventListener('mousemove', tryEvade);
  
    // Block clicks so user cannot click the button; also nudge on click attempt
    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      tryEvade(e);
    });
  });
  