# สื่อการสอนรายวิชากลศาสตร์วิศวกรรม 1 — EN-001-004 Engineering Mechanics 1

> EN-001-004 Engineering Mechanics 1 (Statics & Dynamics) — Next.js e-Learning Site

เว็บไซต์สื่อการสอนออนไลน์ของรายวิชา **EN-001-004 กลศาสตร์วิศวกรรม 1** จำนวน **9 หน่วยการเรียนรู้** (15 สัปดาห์เรียน + 2 สัปดาห์สอบ)
พร้อมใบงานคำนวณและสคริปต์ Python ตรวจคำตอบ (ดาวน์โหลดเป็น Jupyter Notebook `.ipynb` ได้) แบบทบทวน 1 หน้า A4 แผนภาพเวกเตอร์และ FBD (SVG / Mermaid) และแบบทดสอบออนไลน์ 180 ข้อพร้อมเฉลยละเอียด

## หน่วยการเรียนรู้

| หน่วย | สัปดาห์ | ชื่อหน่วยการเรียนรู้ | CLO | ใบงานฝึกปฏิบัติ |
|----|----|------------|-----|------|
| 01 | 1 (3 คาบ) | หลักการเบื้องต้นของกลศาสตร์ (Basic Principles of Mechanics) | CLO1 | Lab 01: แปลงหน่วย เลขนัยสำคัญ และมิติสมการ |
| 02 | 2–3 (6 คาบ) | แรงและผลลัพธ์ของแรง (Forces and Force Resultants) | CLO2 | Lab 02: แยกแรง 3D แรงลัพธ์ และ Dot Product |
| 03 | 4–5 (6 คาบ) | สมดุลของอนุภาค (Equilibrium of a Particle) | CLO2, CLO3 | Lab 03: สมดุลสายเคเบิลและรอก 2D–3D |
| 04 | 6–7 (6 คาบ) | โมเมนต์ของแรง (Moments of Forces) | CLO2 | Lab 04: โมเมนต์ 3D แรงคู่ควบ และลดรูประบบแรง |
| 05 | 9–10 (6 คาบ) | สมดุลของวัตถุแข็งเกร็ง (Equilibrium of a Rigid Body) | CLO2, CLO3 | Lab 05: แรงปฏิกิริยาคาน 2D และเพลา–แบริ่ง 3D |
| 06 | 11–12 (6 คาบ) | การวิเคราะห์โครงสร้าง (Structural Analysis) | CLO3 | Lab 06: โครงถัก 2D วิธีจุดต่อและวิธีภาคตัด |
| 07 | 13–14 (6 คาบ) | ความเสียดทาน (Friction) | CLO3 | Lab 07: การไถล vs พลิกคว่ำ ลิ่ม และสกรู |
| 08 | 15 (3 คาบ) | งานเสมือน (Virtual Work) | CLO4 | Lab 08: งานเสมือนและเสถียรภาพพลังงานศักย์ |
| 09 | 16 (3 คาบ) | พลศาสตร์เบื้องต้น (Introduction to Dynamics) | CLO5 | Lab 09: จลนศาสตร์วิถีตรงและกราฟการเคลื่อนที่ |

## วิธีใช้งาน

```bash
npm install
npm run dev          # เปิด http://localhost:3000
npm run notebooks    # สร้าง content/notebooks/lab-XX.ipynb จากใบงาน
npm run check        # ตรวจความครบถ้วนและรูปแบบของเนื้อหา
npm run build        # build สำหรับ production (สร้าง notebooks ให้อัตโนมัติ)
npm start
```

## โครงสร้างโปรเจกต์

```
EN-001-004-Mechanics1/
├── app/
│   ├── layout.tsx              ← Root layout (ฟอนต์ Prompt, KaTeX, AppShell)
│   ├── page.tsx                ← หน้าหลัก (ภาพรวมรายวิชา + CLO1–CLO5 + ตำราอ้างอิง)
│   ├── module/[id]/page.tsx    ← หน้าเนื้อหาหน่วยการเรียนรู้ (01–09)
│   ├── lab/[id]/page.tsx       ← หน้าใบงาน + ปุ่มดาวน์โหลด .ipynb
│   ├── exam/[id]/page.tsx      ← แบบทดสอบออนไลน์ 20 ข้อ/หน่วย (จับเวลา ตรวจ พิมพ์ผล)
│   ├── exam-prep/page.tsx      ← แนวทางเตรียมสอบกลางภาค & ปลายภาค
│   ├── calc-examples/page.tsx  ← รวมตัวอย่างโจทย์คำนวณ หน่วยที่ 1–9 พร้อมแผนภาพ SVG
│   └── api/content/[...path]/  ← ให้บริการไฟล์ใน content/ (Review Sheet, notebook)
├── components/                 ← Header, Sidebar, MarkdownContent, Mermaid, ExamClient ฯลฯ
├── lib/
│   ├── course.ts               ← ข้อมูลรายวิชา EN-001-004
│   ├── modules-data.ts         ← ข้อมูล 9 หน่วยการเรียนรู้ (สัปดาห์, CLO/LLO, หัวข้อ)
│   └── content.ts              ← อ่าน markdown / exam JSON
├── content/
│   ├── modules/module-01..09.md ← เนื้อหาบทเรียน
│   ├── labs/lab-01..09.md      ← ใบงานคำนวณและโค้ด Python
│   ├── notebooks/lab-01..09.ipynb ← สร้างอัตโนมัติจากใบงาน
│   ├── exams/exam-01..09.json  ← แบบทดสอบ 20 ข้อ/หน่วย (รวม 180 ข้อ)
│   ├── SHEET/                  ← Review Sheet 1 หน้า A4 (review_sheet_01..09.html)
│   ├── exam-prep.md            ← คู่มือเตรียมสอบและแนวข้อสอบอัตนัย 9 ข้อ
│   └── calc-examples.md        ← รวมโจทย์คำนวณและภาพประกอบ FBD
├── public/images/calc/         ← แผนภาพเวกเตอร์ FBD โครงถัก และกราฟจลนศาสตร์ (SVG)
├── scripts/build-notebooks.mjs ← แปลงใบงาน .md → .ipynb
└── scripts/check-content.mjs   ← ตรวจสอบความครบถ้วนของเนื้อหาทั้ง 9 หน่วย
```

## เทคโนโลยี

Next.js 14 (App Router) · TailwindCSS · react-markdown + remark-gfm + remark-math + rehype-katex · Mermaid · Lucide React

---

**ผู้สอน / ผู้เรียบเรียงเอกสารคำสอน:** ผศ.ดร. ชินภัทร ธุระการ  
**สาขาวิชา:** วิศวกรรมเครื่องกลและเมคคาทรอนิกส์ คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม มหาวิทยาลัยกาฬสินธุ์  
**ปรับปรุง:** พฤศจิกายน 2569
