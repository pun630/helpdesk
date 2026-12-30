# Helpdesk Riverside

[Live Demo](https://pun630.github.io/helpdesk/) · เลือก “ลองเป็นผู้แจ้ง” หรือ “ลองเป็นเจ้าหน้าที่” จากหน้าแรกเพื่อเริ่มใช้งาน

ระบบ Helpdesk สำหรับแจ้งปัญหาไอที ติดตามสถานะ และคุยกับเจ้าหน้าที่ ออกแบบหน้าเว็บด้วยธีม Riverside ที่มีฉากพิกเซลเคลื่อนไหว รองรับภาษาไทยและอังกฤษ รวมถึงธีมกลางวันและกลางคืน

## โหมดพอร์ตโฟลิโอ

GitHub Actions สร้างเว็บเดโมแบบ static ที่ path `/helpdesk/` สำหรับแนบผลงานสมัครงาน ไม่ต้องสมัครบัญชี ข้อมูลจำลองและการเปลี่ยนแปลงเก็บไว้ใน localStorage ของเบราว์เซอร์แต่ละคน มีปุ่มรีเซ็ตข้อมูลเดโม ระบบเต็มใช้ Next.js, Django REST Framework และ PostgreSQL ผ่าน Docker Compose ตามขั้นตอนด้านล่าง

## ภาพหน้าเว็บ

ภาพด้านล่างจับจากเว็บจริงโดยใช้ข้อมูลสังเคราะห์ในฐานทดสอบ บัญชีในภาพใช้โดเมน `.test` และไม่มีรหัสผ่านหรือ token

| เข้าสู่ระบบ · กลางวัน | เข้าสู่ระบบ · กลางคืน |
| --- | --- |
| [![หน้าลงชื่อเข้าใช้กลางวัน](demo/riverside/review/signin-day.png)](demo/riverside/review/signin-day.png)<br>ฟอร์มเข้าสู่ระบบและฉากโต๊ะทำงาน | [![หน้าลงชื่อเข้าใช้กลางคืน](demo/riverside/review/signin-night.png)](demo/riverside/review/signin-night.png)<br>ฉากกลางคืนและแสงไฟ |

| คิวงาน · กลางวัน | คิวงาน · กลางคืน |
| --- | --- |
| [![คิวงานกลางวัน](demo/riverside/review/queue-day.png)](demo/riverside/review/queue-day.png)<br>คิวจาก API และตัวค้นหา/ตัวกรอง | [![คิวงานกลางคืน](demo/riverside/review/queue-night.png)](demo/riverside/review/queue-night.png)<br>คิวงานในธีมกลางคืน |

| รายละเอียดและสนทนา | เปิดคำขอใหม่ |
| --- | --- |
| [![แผงรายละเอียดเคส](demo/riverside/review/conversation.png)](demo/riverside/review/conversation.png)<br>ประวัติการตอบกลับและตัวเลือกจัดการงาน | [![ฟอร์มเปิดเคส](demo/riverside/review/request.png)](demo/riverside/review/request.png)<br>กรอกหัวข้อ รายละเอียด ประเภท และความสำคัญ |

| คิวบนมือถือ | รายละเอียดบนมือถือ | ฟอร์มบนมือถือ |
| --- | --- | --- |
| [![คิวงานบนมือถือ](demo/riverside/review/mobile-queue.png)](demo/riverside/review/mobile-queue.png)<br>รายการคำขอ | [![รายละเอียดเคสบนมือถือ](demo/riverside/review/mobile-conversation.png)](demo/riverside/review/mobile-conversation.png)<br>รายละเอียดเต็มหน้าจอ | [![ฟอร์มแจ้งปัญหาบนมือถือ](demo/riverside/review/mobile-request.png)](demo/riverside/review/mobile-request.png)<br>ฟอร์มเต็มหน้าจอ |

[ดูคลิปฉากเคลื่อนไหวและการเปิดฟอร์ม](demo/riverside/review/riverside-effects.mp4) · [ดูผลตรวจและข้อจำกัด](demo/riverside/review/RESULT.md)

## ผู้ใช้งานทำอะไรได้บ้าง

**ผู้แจ้ง** สมัครบัญชี เข้าสู่ระบบ เปิดคำขอ ดูคำขอของตัวเอง และตอบกลับในประวัติของเคสได้

**เจ้าหน้าที่ไอที** เข้าสู่ระบบด้วยบัญชีเจ้าหน้าที่ ดูคิวรวม ค้นหาและกรองคำขอ มอบหมายผู้รับ เปลี่ยนสถานะและความสำคัญ แล้วตอบกลับผู้แจ้งได้

สิทธิ์การมองเห็นและการแก้ไขตรวจจากบัญชีที่เข้าสู่ระบบผ่าน Django API เจ้าหน้าที่เห็นคิวรวมของระบบ ขณะนี้ยังไม่มีการแยกข้อมูลสำหรับหลายบริษัทในระบบ SaaS เดียว

## เทคโนโลยี

- Frontend ใช้ Next.js, React, TypeScript และ CSS พร้อมฉากวาดบน Canvas
- API ใช้ Django REST Framework และ token authentication
- ฐานข้อมูลพัฒนาในเครื่องใช้ PostgreSQL 16 ผ่าน Docker Compose
- ฟอนต์ Inter และ Noto Sans Thai อยู่ใน `frontend/public/fonts/` พร้อมไฟล์ใบอนุญาต

## โครงสร้างโค้ด

```text
frontend/app/                 หน้าแอปและ global styles
frontend/components/          ฟอร์มบัญชี คิวงาน แผงรายละเอียด และฉาก Riverside
frontend/lib/                 การเรียก API การเข้าสู่ระบบ และชนิดข้อมูล ticket
backend/accounts/             สมัครบัญชี เข้าสู่ระบบ และรายชื่อเจ้าหน้าที่
backend/support/              ticket, comments, serializers และสิทธิ์การเข้าถึง
demo/riverside/review/         ภาพเว็บจริง คลิป และผลตรวจ
compose.yaml                  เว็บ API และ PostgreSQL สำหรับพัฒนาในเครื่อง
```

## รันในเครื่อง

ต้องติดตั้ง Docker และ Docker Compose v2 จากโฟลเดอร์โปรเจกต์รัน

```bash
docker compose up --build
```

เปิดเว็บที่ `http://localhost:3000` และ API ที่ `http://localhost:8000/api/` สมัครบัญชีผู้แจ้งจากหน้าเว็บ หากต้องการบัญชีเจ้าหน้าที่ ให้เปิด Terminal อีกหน้าต่างแล้วรัน

```bash
docker compose exec api python manage.py createsuperuser
```

หยุดระบบด้วย `Ctrl+C` หรือใช้ `docker compose down` ซึ่งเก็บ volume ฐานข้อมูลไว้ ค่าพัฒนาเริ่มต้นกำหนดใน `compose.yaml` และแก้ได้ด้วย environment variables ดังนี้

| ตัวแปร | ค่าเริ่มต้น |
| --- | --- |
| `DB_NAME` | `helpdesk` |
| `DB_USER` | `helpdesk` |
| `DB_PASSWORD` | `helpdesk` |
| `DJANGO_SECRET_KEY` | `dev-only-change-me` |
| `DJANGO_DEBUG` | `1` |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` |

ค่าปริยายเหล่านี้มีไว้สำหรับพัฒนาในเครื่องเท่านั้น ก่อนเปิดให้ใช้งานจริงต้องตั้ง secret และค่า host ให้ปลอดภัย ปิด debug และใช้ WSGI server สำหรับ Production แทน Django `runserver` พร้อมตั้ง HTTPS และระบบสำรองฐานข้อมูล

## ทดสอบ

รันทดสอบ Django ในบริการ API

```bash
docker compose exec api python manage.py test support
```

ตรวจ build ของ Frontend

```bash
cd frontend
npm ci
npm run build
```

## API หลัก

| Method | Path | การใช้งาน |
| --- | --- | --- |
| `POST` | `/api/auth/register/` | สมัครบัญชีผู้แจ้ง |
| `POST` | `/api/auth/login/` | เข้าสู่ระบบและรับ token |
| `GET`, `POST` | `/api/tickets/` | ดูคำขอที่บัญชีมีสิทธิ์เห็นหรือเปิดคำขอ |
| `GET`, `PATCH` | `/api/tickets/{id}/` | อ่านเคสหรือแก้รายละเอียดโดยเจ้าหน้าที่ |
| `POST` | `/api/tickets/{id}/comments/` | เพิ่มข้อความตอบกลับ |
| `GET` | `/api/tickets/dashboard/` | ดูยอดรวมคิวสำหรับเจ้าหน้าที่ |
| `GET` | `/api/auth/staff/` | ดูรายชื่อเจ้าหน้าที่สำหรับมอบหมายงาน |

## สถานะและข้อจำกัดที่ตรวจพบ

- ฟังก์ชันเข้าสู่ระบบ สมัครบัญชี จัดการคิว เปิดเคส ค้นหา กรอง มอบหมาย เปลี่ยนสถานะ และตอบกลับเชื่อมกับ API
- `npm run build` ผ่าน และ Django support tests ผ่าน 3 tests ในฐานทดสอบแยก
- ภาพคิวและบทสนทนาใช้บัญชีทดสอบกับข้อมูลสังเคราะห์ ภาพคิวมีหนึ่งรายการจึงมีจำนวนแถวน้อยกว่าต้นแบบ
- ยังตรวจ responsive ไม่ครบทุกความกว้าง ภาษา และธีม รวมถึงยังไม่ได้ตรวจสิทธิ์ด้วยบัญชีผู้แจ้งคนที่สองหรือ session หมดอายุ
- รายละเอียดผลตรวจอยู่ใน [`demo/riverside/review/RESULT.md`](demo/riverside/review/RESULT.md)
