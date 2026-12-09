
// สไลด์เสริมดวง
let currentIndex = 0;
const containers = [
  document.querySelector('.luck-card-container1'),
  document.querySelector('.luck-card-container2')
];
const buttons = document.querySelectorAll('.luck-card-btn-slide .btn');

function selectSet(index) {
  if(index === currentIndex) return;

  const current = containers[currentIndex];
  const next = containers[index];

  const direction = index > currentIndex ? 'next' : 'prev';

  current.style.transform = direction === 'next' ? 'translateX(-100%)' : 'translateX(100%)';
  current.style.opacity = '0';
  current.classList.remove('active');

  next.style.transform = direction === 'next' ? 'translateX(100%)' : 'translateX(-100%)';
  next.style.opacity = '0';
  next.classList.add('active');

  void next.offsetWidth;

  next.style.transform = 'translateX(0)';
  next.style.opacity = '1';

  buttons.forEach(btn => btn.classList.remove('active'));
  buttons[index].classList.add('active');

  currentIndex = index;
}

// เลือกราศี
const zodiacItems = document.querySelectorAll('.zodiac');

zodiacItems.forEach(item => {
  item.addEventListener('click', () => {

    zodiacItems.forEach(z => z.classList.remove('active'));

    item.classList.add('active');
  });
});

// โหลดผลการทำนาย
const startBtn = document.querySelector(".start-predict-btn");
const overlay = document.getElementById("loadingOverlay");
const resultContent = document.getElementById("resultContent")
const closeBtn = document.getElementById("closePopup")

startBtn.addEventListener("click", () => {
    startBtn.disabled = true;

    overlay.classList.add("active");

    setTimeout(() => {
        overlay.classList.remove("active");
        startBtn.disabled = false;
        resultContent.style.display = "block";
        startBtn.textContent = "แสดงผลการทำนาย";
    }, 3000);
});

closeBtn.addEventListener("click", () => {
  resultContent.style.display="none"
  startBtn.textContent = "เริ่มทำนาย";
});

// เลือกประเภทการทำนาย
const pickContent = document.querySelectorAll('.group');

pickContent.forEach(item => {
  item.addEventListener('click', () => {

    pickContent.forEach(z => z.classList.remove('active'));

  item.classList.add('active');
  });
});

// เลือกจำนวนดูไพ่ทาโรต์
const pick123Card = document.querySelectorAll('.pick-card-135');
const pickCard = document.querySelectorAll('.no-card-container');

pick123Card.forEach((item, index) => {
  item.addEventListener('click', () => {

    pick123Card.forEach(z => z.classList.remove('active'));

    pickCard.forEach(c => {
      c.style.display = "none";
      c.classList.remove("active");
    });

    item.classList.add('active');

    pickCard[index].style.display = "flex";
    pickCard[index].classList.add("active");
  });
});

// ปุ่มรีเฟรช
const refreshBtn = document.querySelector('.refresh');

refreshBtn.addEventListener('click', () => {

  pick123Card.forEach(z => z.classList.remove('active'));

  pickCard.forEach(c => {
    c.style.display = "none";
    c.classList.remove("active");
  });

  pick123Card[1].classList.add("active");
  pickCard[1].style.display = "flex";
  pickCard[1].classList.add("active");

  maxPick = 3;
  resetSelection();

  refreshBtn.classList.add('spin');
  setTimeout(() => refreshBtn.classList.remove('spin'), 500);
});

// เลือกปุ่มกำหนดจำนวน (1,3,5)
const pickButtons = document.querySelectorAll('.pick-card-135');
const alreadyPickCard = document.querySelectorAll('.card-image');
const previewSets = {
  1: document.querySelector('#set1'),
  3: document.querySelector('#set2'),
  5: document.querySelector('#set3')
};

let selectedCards = [];
let maxPick = 3;

pickButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    
    pickButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    maxPick = index === 0 ? 1 : index === 1 ? 3 : 5;

    resetSelection();
  });
});

alreadyPickCard.forEach(item => {
  item.addEventListener('click', () => {
    const index = selectedCards.indexOf(item);

    if (index !== -1) {
      // ถ้ากดซ้ำ ออกจากการเลือก
      selectedCards.splice(index, 1);
      item.classList.remove('active');
      item.querySelector('.picking-num').innerHTML = '';
    } else {
      // ถ้ายังไม่เกิน maxPick ให้เพิ่มการ์ด
      if (selectedCards.length < maxPick) {
        selectedCards.push(item);
        item.classList.add('active');
      }
    }

    selectedCards.forEach((card, i) => {
      card.querySelector('.picking-num').innerHTML = `<h1>${i + 1}</h1>`;
    });

    updatePreview();
  });
});

// ล้างสถานะการเลือกการ์ด
function resetSelection() {
  selectedCards.forEach(card => {
    card.classList.remove('active');
    card.querySelector('.picking-num').innerHTML = '';
  });

  selectedCards = [];

  Object.values(previewSets).forEach(set => set.classList.remove('active'));

  previewSets[maxPick].classList.add('active');

  previewSets[maxPick].querySelectorAll('.card').forEach(c => {
    c.innerHTML = '';
  });
}

//  การอัปเดตการ์ดตัวอย่าง
function updatePreview() {
  
  Object.values(previewSets).forEach(set => set.classList.remove('active'));

  previewSets[maxPick].classList.add('active');

  previewSets[maxPick].querySelectorAll('.card').forEach(c => c.innerHTML = '');

  selectedCards.forEach((card, i) => {
    const img = card.querySelector('img').cloneNode(true);
    previewSets[maxPick].querySelectorAll('.card')[i].appendChild(img);
  });
}

// เปิดแถบค้นหา
const searchIcon = document.querySelector('.fa-search');
const searchBar = document.querySelector('.search-bar');

searchIcon.addEventListener('click', () => {
  searchBar.classList.toggle('active');
});

// เปิดแถบบาร์ด้านข้าง
const  hamIcon = document.querySelector('.fa-bars');
const hamBar = document.querySelector('.menu-bar');
const closeBarBtn = document.querySelector('.menu-bar .close-btn');

hamIcon.addEventListener('click', () => {
  hamBar.classList.add('active');
});

closeBarBtn.addEventListener('click', () => {
  hamBar.classList.remove('active');
});

// สลับการ์ดเนื้อหา
const photos = document.querySelectorAll('.photo');
const contentSets = document.querySelectorAll('.content-set');

photos.forEach((photo, index) => {
    photo.addEventListener('click', () => {
      
        if(photo.classList.contains('active')) return;

        photos.forEach(p => p.classList.remove('active'));
        photo.classList.add('active');

        contentSets.forEach((set, i) => {
            set.classList.remove('active');
        });
        
        contentSets[index].classList.add('active');
    });
});
