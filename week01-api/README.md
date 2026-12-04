# week01-api

ใบงานที่ 1 รายวิชา 10301232 การพัฒนาระบบฝั่งเซิร์ฟเวอร์ (HTTP และโครงสร้าง NestJS)

## วิธีใช้งาน

ต้องใช้ Node.js 20.19 ขึ้นไปในการรันแอป (ใช้ 22.22.3 ขึ้นไป หากจะใช้คำสั่ง `nest generate`)

```bash
npm install
npm run start:dev
```

เปิด http://localhost:3000 จะเห็นข้อความ `Hello World!`
(เปลี่ยนพอร์ตได้ด้วยตัวแปร `PORT` เช่น `PORT=4000 npm run start:dev`)

## โครงสร้างโครงการ

```
src/
├── main.ts                 จุดเริ่มต้นของโปรแกรม
├── app.module.ts           โมดูลหลัก
├── app.controller.ts       Controller ตัวอย่าง (GET /)
├── app.service.ts          Service ตัวอย่าง
├── common/validation.ts    ฟังก์ชันแปลง/ตรวจค่าจาก query string ที่ใช้ร่วมกัน
├── converter/              ตอนที่ 5.4 - 5.5  (GET /converter?value=)
├── shipping/               โจทย์ที่ 1  ค่าจัดส่งพัสดุ   (GET /shipping?weight=&zone=)
├── fine/                   โจทย์ที่ 2  ค่าปรับหนังสือ   (GET /fine?days=&type=)
└── electricity/            โจทย์ที่ 3  ค่าไฟฟ้าขั้นบันได (GET /electricity?units=&type=)
```

ทุกโมดูลแบ่งหน้าที่เหมือนกัน
- **Controller** รับค่าจาก query string แปลงเป็นตัวเลข และตรวจความถูกต้อง (ไม่ถูกต้อง = 400)
- **Service** เก็บกฎการคำนวณทั้งหมด
- **Module** รวม Controller และ Service เข้าด้วยกัน

## การทดสอบ

เปิดไฟล์ `requests.http` ใน VS Code (ติดตั้งส่วนขยาย REST Client) แล้วกด Send Request
หรือใช้ curl / Bruno ก็ได้ เช่น

```bash
curl -i "http://localhost:3000/shipping?weight=2.5&zone=north"
curl -i "http://localhost:3000/fine?days=60&type=reference"
curl -i "http://localhost:3000/electricity?units=abc&type=residential"
```

### ผลที่คาดหวัง

| โจทย์ | คำขอ | ผลลัพธ์ |
|---|---|---|
| 1 | `?weight=1&zone=bangkok` | total 50 |
| 1 | `?weight=2.5&zone=north` | total 96 |
| 1 | `?weight=0.5&zone=south` | total 75 |
| 2 | `?days=2&type=general` | total 0 |
| 2 | `?days=8&type=general` | total 25 |
| 2 | `?days=10&type=reserve` | total 140 |
| 2 | `?days=60&type=reference` | total 500 (ชนเพดาน) |
| 3 | `?units=100&type=residential` | total 340 |
| 3 | `?units=200&type=residential` | total 690 |
| 3 | `?units=500&type=business` | total 1940 |
| 3 | `?units=0&type=residential` | total 40 |
| ทุกโจทย์ | ไม่ส่งค่า / ไม่ใช่ตัวเลข / ติดลบ / ประเภทไม่รู้จัก | 400 |

คำตอบเมื่อข้อมูลไม่ถูกต้องจะอยู่ในรูปแบบ

```json
{ "message": "weight ต้องเป็นตัวเลขมากกว่า 0", "error": "Bad Request", "statusCode": 400 }
```
