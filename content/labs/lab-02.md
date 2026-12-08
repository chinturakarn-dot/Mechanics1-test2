## ข้อมูลทั่วไปของใบงาน

| หัวข้อ | รายละเอียด |
|---|---|
| ชื่อใบงาน | Lab 02: การแยกแรง 3 มิติ แรงลัพธ์ และผลคูณเชิงสเกลาร์ |
| วิชา | EN-001-004 กลศาสตร์วิศวกรรม 1 (Engineering Mechanics 1) |
| สัปดาห์ | 2–3 |
| CLO/LLO | CLO2 (LLO2-1, LLO2-2, LLO2-3) |
| เครื่องมือ | เครื่องคิดเลขวิทยาศาสตร์ และ Python (`math`) |
| เวลาที่ใช้ | 2 ชั่วโมง |
| สิ่งที่ต้องส่ง | วิธีทำแสดงสูตร + โค้ดตรวจสอบผลลัพธ์ใน `.ipynb` |

### วัตถุประสงค์

1. รวมแรงในระนาบ 2 มิติจากหลายแรงโดยใช้วิธีแยกองค์ประกอบมุมฉากได้
2. สร้างเวกเตอร์บอกตำแหน่ง เวกเตอร์หนึ่งหน่วย และเวกเตอร์แรง 3 มิติจากพิกัดจุดได้
3. คำนวณมุมระหว่างสายเคเบิล 2 เส้น และแตกแรงขนาน–ตั้งฉากแนวเส้นด้วยผลคูณเชิงสเกลาร์ได้

## ข้อที่ 0: ฟังก์ชันช่วยคำนวณเวกเตอร์ 3 มิติ

### โค้ดเริ่มต้น

```python
import math

def norm(v):
    return math.sqrt(sum(c * c for c in v))

def unit(v):
    n = norm(v)
    return tuple(c / n for c in v)

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

print("ฟังก์ชันเวกเตอร์พร้อมใช้งาน")
```

## ข้อที่ 1: แรงลัพธ์ในระนาบ 2 มิติ (แบบฝึกหัดจากหน่วยที่ 2)

### โจทย์

ตะปูยึดติดกับแผ่นเหล็กถูกดึงด้วยแรง 3 แรงพร้อมกัน:
- $F_1 = 400\ \text{N}$ ทำมุม $+45^\circ$ (จตุภาคที่ 1)
- $F_2 = 250\ \text{N}$ ชี้ในแนวแกน $-y$ (ลงตรง $270^\circ$)
- $F_3 = 500\ \text{N}$ ทำมุมสามเหลี่ยม $3\text{–}4\text{–}5$ ไปทางซ้ายและขึ้นบน (แนวนอน $-4$, แนวตั้ง $+3$, จตุภาคที่ 2)

จงคำนวณหา $F_{Rx}$, $F_{Ry}$, ขนาดแรงลัพธ์ $F_R$ และมุม $\theta$ วัดทวนเข็มจากแกน $+x$

### โค้ดเริ่มต้น

```python
F1x, F1y = 400 * math.cos(math.radians(45)), 400 * math.sin(math.radians(45))
F2x, F2y = 0.0, -250.0
F3x, F3y = -500 * (4 / 5), 500 * (3 / 5)

FRx = F1x + F2x + F3x
FRy = F1y + F2y + F3y
FR = math.hypot(FRx, FRy)
theta = math.degrees(math.atan2(FRy, FRx))

print(f"FRx = {FRx:.2f} N, FRy = {FRy:.2f} N")
print(f"FR  = {FR:.2f} N (3 sig: {FR:.3g} N), theta = {theta:.2f} deg")
```

## ข้อที่ 2: แรงตามแนวสายเคเบิลใน 3 มิติและแรงลัพธ์

### โจทย์

เสาอากาศสูงยึดไว้ด้วยสายเคเบิล 2 เส้นจากยอดเสาที่จุด $A(0, 0, 6)\ \text{m}$ ลงมายังจุดสมอบนพื้น $B(3, -2, 0)\ \text{m}$ และ $C(2, 4, 0)\ \text{m}$ ถ้าสายเคเบิล $AB$ มีแรงดึง $F_{AB} = 700\ \text{N}$ และสายเคเบิล $AC$ มีแรงดึง $F_{AC} = 560\ \text{N}$
1. จงเขียน $\mathbf{F}_{AB}$ และ $\mathbf{F}_{AC}$ ในรูปเวกเตอร์คาร์ทีเซียน
2. จงหาแรงลัพธ์ $\mathbf{F}_R = \mathbf{F}_{AB} + \mathbf{F}_{AC}$ และมุมทิศทาง $\alpha, \beta, \gamma$ ของ $\mathbf{F}_R$
3. จงหามุม $\theta$ ระหว่างสายเคเบิล $AB$ และ $AC$ ณ จุด $A$

### โค้ดเริ่มต้น

```python
A = (0, 0, 6)
B = (3, -2, 0)
C = (2, 4, 0)

r_AB = tuple(b - a for a, b in zip(A, B))
r_AC = tuple(c - a for a, c in zip(A, C))

u_AB = unit(r_AB)
u_AC = unit(r_AC)

F_AB = tuple(700 * u for u in u_AB)
F_AC = tuple(560 * u for u in u_AC)
F_R = tuple(a + b for a, b in zip(F_AB, F_AC))

mag_R = norm(F_R)
alpha, beta, gamma = [math.degrees(math.acos(c / mag_R)) for c in F_R]
angle_AB_AC = math.degrees(math.acos(dot(u_AB, u_AC)))

print("F_AB =", [round(x, 2) for x in F_AB], "N")
print("F_AC =", [round(x, 2) for x in F_AC], "N")
print("F_R  =", [round(x, 2) for x in F_R], f"N (|FR| = {mag_R:.1f} N)")
print(f"alpha={alpha:.1f}°, beta={beta:.1f}°, gamma={gamma:.1f}°")
print(f"มุมระหว่าง AB และ AC = {angle_AB_AC:.1f}°")
```

## ข้อที่ 3: การฉายแรงขนานและตั้งฉากแนวท่อ (Dot Product)

### โจทย์

ถ้ามีแรง $\mathbf{F} = \{120\mathbf{i} + 240\mathbf{j} - 180\mathbf{k}\}\ \text{N}$ กระทำต่อท่อที่วางแนวจากจุด $P(1, 0, 2)\ \text{m}$ ไปยัง $Q(4, 4, 2)\ \text{m}$ จงหาขนาดแรงที่ดึงตามแนวท่อ ($F_\parallel$) และขนาดแรงที่พยายามดัดงอตั้งฉากกับท่อ ($F_\perp$)

### โค้ดเริ่มต้น

```python
F = (120, 240, -180)
r_PQ = (4 - 1, 4 - 0, 2 - 2)
u_PQ = unit(r_PQ)

F_par = dot(F, u_PQ)
F_mag = norm(F)
F_perp = math.sqrt(F_mag**2 - F_par**2)

print(f"F_parallel = {F_par:.2f} N")
print(f"F_perp     = {F_perp:.2f} N")
```
