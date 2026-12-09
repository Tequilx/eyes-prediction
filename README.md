# Eyes Prediction

เว็บไซต์ดูดวง (ไพ่ทาโรต์ / ราศี / เสริมดวง) สร้างด้วย HTML, CSS และ JavaScript ล้วน ไม่มี backend และไม่มี build step
เป็นงานในรายวิชา Website Design for Development

## โครงสร้างไฟล์

```
eyes-prediction/
├── index.html   # โครงหน้าเว็บทั้งหมด
├── style.css    # สไตล์ทั้งหมด
├── script.js    # การโต้ตอบ เช่น เลือกราศี เลือกไพ่ สไลด์ เมนู
└── img/         # รูปภาพและไอคอน
```

## วิธีเปิดดูในเครื่อง

เปิดไฟล์ `index.html` ด้วยเบราว์เซอร์ได้เลย หรือรันเซิร์ฟเวอร์ง่ายๆ:

```bash
python3 -m http.server 8000
# แล้วเปิด http://localhost:8000
```

ต้องต่ออินเทอร์เน็ตเพื่อโหลดฟอนต์ (Google Fonts) และไอคอน (Font Awesome)

## Deploy

Deploy บน Vercel เป็น static site ไม่ต้องตั้งค่า build
