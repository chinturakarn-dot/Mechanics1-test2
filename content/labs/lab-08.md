## ข้อมูลทั่วไปของใบงาน

| หัวข้อ | รายละเอียด |
|---|---|
| ชื่อใบงาน | Lab 08: หลักการงานเสมือนและเสถียรภาพพลังงานศักย์ |
| วิชา | EN-001-004 กลศาสตร์วิศวกรรม 1 (Engineering Mechanics 1) |
| สัปดาห์ | 15 |
| CLO/LLO | CLO4 (LLO8-1, LLO8-2) |
| เครื่องมือ | เครื่องคิดเลขวิทยาศาสตร์ และ Python (`math`) |
| เวลาที่ใช้ | 2 ชั่วโมง |
| สิ่งที่ต้องส่ง | สมการงานเสมือน $\delta U = 0$ + กราฟ/ตาราง $V(\theta)$ ใน `.ipynb` |

### วัตถุประสงค์

1. คำนวณแรงสมดุลในกลไก 1 องศาอิสระด้วยวิธีงานเสมือน ($\delta U = 0$) และเทียบกับวิธีสมดุลสถิตได้
2. เขียนฟังก์ชันพลังงานศักย์ $V(\theta)$ และอนุพันธ์ $dV/d\theta, d^2V/d\theta^2$ เพื่อระบุจุดสมดุลและเสถียรภาพได้

## ข้อที่ 1: เปรียบเทียบแรงต้าน $P$ ของกลไกขากรรไกรที่มุมต่างๆ

### โจทย์

จากตัวอย่าง 8.1 ที่ $P(\theta) = \frac{W}{2\tan\theta}$ (เมื่อ $W = 400\ \text{N}$) จงคำนวณแรง $P$ ที่มุม $\theta = 15^\circ, 30^\circ, 45^\circ, 60^\circ, 75^\circ$ และสังเกตว่าเหตุใดแรง $P$ จึงมีค่าน้อยลงมากเมื่อ $\theta$ เข้าใกล้ $90^\circ$

### โค้ดเริ่มต้น

```python
import math

W = 400.0
for deg in [15, 30, 45, 60, 75]:
    th = math.radians(deg)
    P = W / (2 * math.tan(th))
    print(f"theta = {deg:2d}°  ->  P = {P:7.2f} N")
```

## ข้อที่ 2: ตรวจสอบเสถียรภาพของพลังงานศักย์ $V(\theta)$ เชิงตัวเลข

### โจทย์

ใช้ฟังก์ชันพลังงานศักย์จากตัวอย่าง 8.2:
$$V(\theta) = \frac{WL}{2}\cos\theta + \frac{1}{2}k(L\sin\theta)^2$$
กำหนด $L = 2\ \text{m}$, $W = 200\ \text{N}$, $k = 500\ \text{N/m}$ จงคำนวณค่า $V(\theta)$, $dV/d\theta$ และ $d^2V/d\theta^2$ ในช่วง $0^\circ$ ถึง $90^\circ$ เพื่อยืนยันตำแหน่งสมดุลเสถียรและไม่เสถียร

### โค้ดเริ่มต้น

```python
import math

L = 2.0
W = 200.0
k = 500.0

def V(th):
    return 0.5 * W * L * math.cos(th) + 0.5 * k * (L * math.sin(th))**2

def dV(th):
    return -0.5 * W * L * math.sin(th) + k * (L**2) * math.sin(th) * math.cos(th)

def ddV(th):
    return -0.5 * W * L * math.cos(th) + k * (L**2) * (math.cos(th)**2 - math.sin(th)**2)

th_eq2 = math.acos(W / (2 * k * L))
for label, th in [("theta_1 = 0 deg", 0.0), (f"theta_2 = {math.degrees(th_eq2):.2f} deg", th_eq2)]:
    print(f"{label:22s} | V = {V(th):7.2f} J | dV = {dV(th):8.4f} | d2V = {ddV(th):9.2f}")
```
