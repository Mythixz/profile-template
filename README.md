# Profile template

เทมเพลตเว็บโปรไฟล์ (Next.js) และ README สำหรับหน้า GitHub ข้อมูลและรูปทั้งหมดเป็นตัวอย่าง เปลี่ยนเป็นของตัวเองได้เลย

## เริ่มใช้งาน

ต้องมี [Node.js](https://nodejs.org) 20.9 ขึ้นไป และ Google Chrome (ใช้สร้างภาพ README)

```bash
npm install
npm run dev
```

เปิด http://localhost:3000

## 1. แก้เว็บ

| อยากแก้ | ไฟล์ |
| :-- | :-- |
| ข้อความ ลิงก์ ผลงาน ทุกอย่างบนหน้าเว็บ | `app/content.ts` |
| รูปโปรไฟล์ | ใส่รูปใน `public/` แล้วแก้ `profile.photo` |
| ภาพพื้นหลังด้านบน | แทนที่ `public/hero-skyline.webp` (ภาพแนวนอน โทนมืด) |
| โลโก้ | ใส่ใน `public/logos/` แล้วแก้ path ใน `app/content.ts` |
| ใบ cert | ใส่ใน `public/certs/` |
| สี | ส่วนบนสุดของ `app/globals.css` |

- ซ่อนตัวนับถอยหลัง: ตั้ง `launch` เป็น `null`
- ซ่อนแถบ freelance: ตั้ง `freelance` เป็น `null`
- ซ่อนการแข่งขันหรือใบ cert: ตั้งเป็น `[]`
- โลโก้สีเข้มที่มองไม่เห็นบนพื้นดำ: เพิ่ม `needsTile: true`

## 2. แก้ README ของ GitHub

1. แก้ข้อความและโลโก้ในภาพที่ `github-profile/content.mjs`
2. รัน `npm run readme` เพื่อสร้างภาพใหม่
3. แก้ข้อความที่เหลือและคำอธิบายภาพ (`alt`) ใน `github-profile/README.md`
4. สร้าง repo แบบ public ที่**ชื่อเดียวกับ username ของคุณ** แล้วคัดลอก `README.md` กับโฟลเดอร์ `assets` ไปใส่

ถ้าหา Chrome ไม่เจอ ให้ตั้ง `CHROME_PATH` เป็นที่อยู่ของโปรแกรม

## ก่อนขึ้นเว็บจริง

- เปลี่ยนข้อความตัวอย่างให้หมด: ค้นหา `Your`, `00` และ `example.com`
- ใส่เฉพาะผลงานและตัวเลขที่ยืนยันได้
- ขออนุญาตก่อนใช้ชื่อหรือโลโก้ลูกค้า และก่อนใส่ชื่อเพื่อนร่วมทีม
- ตั้ง `site.indexable` เป็น `true` ถ้าอยากให้ Google ค้นเจอ

ไอคอนใน `public/tech` เป็นเครื่องหมายการค้าของเจ้าของแต่ละราย
