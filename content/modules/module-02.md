## วัตถุประสงค์การเรียนรู้

- จำแนกชนิดของแรงภายนอก แรงภายใน แรงดึง–แรงอัด–แรงเฉือน และแรงแบบจุด–แรงกระจายได้ (LLO2-1)
- คำนวณแรงลัพธ์ของระบบแรงในระนาบ 2 มิติ ทั้งโดยกฎสี่เหลี่ยมด้านขนาน กฎของโคไซน์–ไซน์ และการแยกองค์ประกอบมุมฉากได้ (LLO2-1)
- เขียนและรวมเวกเตอร์แรง 3 มิติในรูปเวกเตอร์คาร์ทีเซียน ใช้โคไซน์แสดงทิศทาง เวกเตอร์บอกตำแหน่ง และแรงตามแนวเส้นได้ (LLO2-2)
- ประยุกต์ผลคูณเชิงสเกลาร์ (Dot Product) เพื่อหามุมระหว่างเวกเตอร์ 2 เส้น และแตกองค์ประกอบแรงขนานกับตั้งฉากแกนที่กำหนดได้ (LLO2-3)

## 1. ความหมายและชนิดของแรง (Classification of Forces)

**แรง (Force)** คือการกระทำของวัตถุหนึ่งต่ออีกวัตถุหนึ่งที่พยายามเปลี่ยนแปลงสภาพการหยุดนิ่งหรือการเคลื่อนที่ของวัตถุนั้น เป็นปริมาณเวกเตอร์ที่มี **ขนาด ทิศทาง และจุดกระทำ** (แนวแรง หรือ Line of Action)

```mermaid
flowchart TB
    F["การจำแนกแรงในทางวิศวกรรม"] --> EX["แรงภายนอก (External Forces)<br>แรงกระทำ จากภายนอก + น้ำหนัก + ปฏิกิริยา"]
    F --> IN["แรงภายใน (Internal Forces)<br>N (แรงตามแนวแกน), V (แรงเฉือน), M (โมเมนต์ดัด)"]
    F --> DT["จำแนกตามการกระจาย"]
    DT --> CF["แรงแบบจุด (Concentrated Force)<br>กระทำบนพื้นที่เล็กมาก"]
    DT --> DF["แรงกระจาย (Distributed Force)<br>w(x) N/m บนคาน"]
```

| ชนิดของแรง | ลักษณะสำคัญ | ตัวอย่าง |
|---|---|---|
| **แรงดึง (Tension, $T$)** | พยายามยืดหรือดึงชิ้นส่วนออกจากกัน | ลวดสลิง โซ่ เคเบิล เชือกดึงของ |
| **แรงอัด (Compression, $C$)** | พยายามกดหรือบีบอัดชิ้นส่วนให้สั้นลง | เสาอาคาร ขาค้ำยัน กระบอกไฮดรอลิกขณะดัน |
| **แรงเฉือน (Shear Force, $V$)** | พยายามทำให้หน้าตัดเลื่อนไถลผ่านกันในแนวขนานหน้าตัด | สลักเกลียว หมุดย้ำ แรงตัดโลหะ |
| **แรงสัมผัส vs แรงระยะไกล** | สัมผัสโดยตรง vs ผ่านสนาม (แรงโน้มถ่วง แม่เหล็ก) | ล้อกดถนน vs น้ำหนัก $W = mg$ |

## 2. การรวมแรงที่อยู่ในระนาบเดียวกัน (2D Coplanar Forces)

### 2.1 กฎสี่เหลี่ยมด้านขนานและกฎสามเหลี่ยม

แรง 2 แรง $\mathbf{F}_1$ และ $\mathbf{F}_2$ ที่กระทำร่วมกัน ณ จุดเดียวสามารถรวมกันเป็นแรงลัพธ์ $\mathbf{F}_R = \mathbf{F}_1 + \mathbf{F}_2$ ได้ด้วยรูปสามเหลี่ยมแรง โดยมีสมการตรีโกณมิติที่สำคัญ:

$$\text{กฎของโคไซน์ (Law of Cosines):} \quad F_R = \sqrt{F_1^2 + F_2^2 - 2F_1 F_2 \cos c}$$

$$\text{กฎของไซน์ (Law of Sines):} \quad \frac{F_1}{\sin a} = \frac{F_2}{\sin b} = \frac{F_R}{\sin c}$$

### 2.2 การแยกองค์ประกอบมุมฉากและการรวมแรงหลายแรง

เมื่อมีแรงหลายแรง $\mathbf{F}_1, \mathbf{F}_2, \dots, \mathbf{F}_n$ วิธีที่แม่นยำและสะดวกที่สุดคือแยกแรงแต่ละตัวเข้าแกน $x$ และ $y$ โดยอาจบอกทิศทางด้วยมุม $\theta$ หรือ**สามเหลี่ยมความชัน (Slope Triangle)** อัตราส่วน $a\text{–}b\text{–}c$ เช่น $3\text{–}4\text{–}5$ หรือ $5\text{–}12\text{–}13$:

$$F_x = F\cos\theta \quad \text{หรือ} \quad F \left(\frac{a}{c}\right), \qquad F_y = F\sin\theta \quad \text{หรือ} \quad F \left(\frac{b}{c}\right)$$

ในรูปเวกเตอร์คาร์ทีเซียน 2 มิติ ($\mathbf{i}, \mathbf{j}$ เป็นเวกเตอร์หนึ่งหน่วยตามแกน $+x, +y$):

$$\mathbf{F}_R = \sum \mathbf{F} = \left(\sum F_x\right)\mathbf{i} + \left(\sum F_y\right)\mathbf{j} = F_{Rx}\mathbf{i} + F_{Ry}\mathbf{j}$$

ขนาดและทิศทางของแรงลัพธ์ (วัดทวนเข็มนาฬิกาหรืออ้างอิงจตุภาคให้ชัดเจน):

$$F_R = \sqrt{F_{Rx}^2 + F_{Ry}^2}, \qquad \theta = \tan^{-1}\left|\frac{F_{Ry}}{F_{Rx}}\right|$$

## 3. แรงในระบบพิกัดฉาก 3 มิติ (3D Cartesian Vectors)

### 3.1 เวกเตอร์คาร์ทีเซียนและโคไซน์แสดงทิศทาง

ในระบบพิกัดมุมฉากมือขวา $(x, y, z)$ เวกเตอร์ $\mathbf{A}$ เขียนได้เป็น:

$$\mathbf{A} = A_x\mathbf{i} + A_y\mathbf{j} + A_z\mathbf{k}, \qquad |\mathbf{A}| = A = \sqrt{A_x^2 + A_y^2 + A_z^2}$$

**เวกเตอร์หนึ่งหน่วย (Unit Vector, $\mathbf{u}_A$)** บอกทิศทางโดยมีขนาดเท่ากับ $1$ และ**ไม่มีหน่วย**:

$$\mathbf{u}_A = \frac{\mathbf{A}}{A} = \frac{A_x}{A}\mathbf{i} + \frac{A_y}{A}\mathbf{j} + \frac{A_z}{A}\mathbf{k} = \cos\alpha\,\mathbf{i} + \cos\beta\,\mathbf{j} + \cos\gamma\,\mathbf{k}$$

โดย $\alpha, \beta, \gamma$ คือมุมทิศทางตามพิกัด (Coordinate Direction Angles, $0^\circ \le \alpha, \beta, \gamma \le 180^\circ$) ที่วัดจากแกนบวก $+x, +y, +z$ ไปยังหางเวกเตอร์ $\mathbf{A}$ ซึ่งมีความสัมพันธ์บังคับ:

$$\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$$

> [!TIP]
> เนื่องจาก $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$ หากโจทย์กำหนดมุมมาให้เพียง **2 มุม** เราสามารถหามุมที่ 3 ได้ทันที แต่ต้องตรวจสอบเครื่องหมาย $+$ หรือ $-$ จากภาพว่าเวกเตอร์ชี้อยู่ในอัฐภาค (Octant) ใด

### 3.2 มุมตามขวางและมุมราบ (Transverse & Azimuth Angles: $\phi, \theta$)

เมื่อทราบขนาดแรง $F$ มุม $\phi$ ที่ทำกับแกน $+z$ และมุมเงาฉาย $\theta$ บนระนาบ $x\text{–}y$ วัดจากแกน $+x$:

$$F_z = F\cos\phi, \qquad F' = F\sin\phi$$

$$F_x = F'\cos\theta = F\sin\phi\cos\theta, \qquad F_y = F'\sin\theta = F\sin\phi\sin\theta$$

### 3.3 เวกเตอร์บอกตำแหน่งและแรงตามแนวเส้น

เวกเตอร์บอกตำแหน่งจากจุด $A(x_A, y_A, z_A)$ ไปยังจุด $B(x_B, y_B, z_B)$ คือ **พิกัดปลายลบพิกัดต้น**:

$$\mathbf{r}_{AB} = (x_B - x_A)\mathbf{i} + (y_B - y_A)\mathbf{j} + (z_B - z_A)\mathbf{k}$$

แรงขนาด $F$ ที่มีแนวแรงผ่านจุด $A$ พุ่งไปทางจุด $B$ เขียนในรูปเวกเตอร์คาร์ทีเซียนได้โดยคูณขนาด $F$ กับเวกเตอร์หนึ่งหน่วย $\mathbf{u}_{AB} = \mathbf{r}_{AB}/r_{AB}$:

$$\mathbf{F} = F\,\mathbf{u}_{AB} = F\left(\frac{(x_B - x_A)\mathbf{i} + (y_B - y_A)\mathbf{j} + (z_B - z_A)\mathbf{k}}{\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}}\right)$$

และแรงลัพธ์ 3 มิติของหลายแรงคือ:

$$\mathbf{F}_R = \sum \mathbf{F} = \left(\sum F_x\right)\mathbf{i} + \left(\sum F_y\right)\mathbf{j} + \left(\sum F_z\right)\mathbf{k}$$

## 4. ผลคูณเชิงสเกลาร์ (Dot Product)

ผลคูณเชิงสเกลาร์ของเวกเตอร์ $\mathbf{A}$ และ $\mathbf{B}$ ให้ผลลัพธ์เป็น**ปริมาณสเกลาร์** นิยามว่า:

$$\mathbf{A} \cdot \mathbf{B} = AB\cos\theta = A_x B_x + A_y B_y + A_z B_z$$

| การประยุกต์ใช้งาน | สูตรที่ใช้ | หมายเหตุสำคัญ |
|---|---|---|
| **หามุม $\theta$ ระหว่างเวกเตอร์ 2 เส้น** | $\theta = \cos^{-1}\!\left(\dfrac{\mathbf{A}\cdot\mathbf{B}}{AB}\right) = \cos^{-1}(\mathbf{u}_A \cdot \mathbf{u}_B)$ | $0^\circ \le \theta \le 180^\circ$; ถ้า $\mathbf{A}\cdot\mathbf{B} = 0$ แปลว่าตั้งฉากกัน |
| **องค์ประกอบขนานแกน $a$ (Scalar Proj.)** | $A_a = A\cos\theta = \mathbf{A} \cdot \mathbf{u}_a$ | ถ้าค่าเป็นลบ แสดงว่าชี้ตรงข้ามทิศ $\mathbf{u}_a$ |
| **องค์ประกอบเวกเตอร์ขนานแกน $a$** | $\mathbf{A}_\parallel = A_a \mathbf{u}_a = (\mathbf{A}\cdot\mathbf{u}_a)\mathbf{u}_a$ | ต้องใช้เวกเตอร์หนึ่งหน่วย $\mathbf{u}_a$ เท่านั้น |
| **องค์ประกอบตั้งฉากแกน $a$** | $\mathbf{A}_\perp = \mathbf{A} - \mathbf{A}_\parallel$ และ $A_\perp = \sqrt{A^2 - A_a^2}$ | ใช้หาแรงตั้งฉากกับคานหรือท่อ |

## 5. ตัวอย่างการคำนวณ (Worked Examples)

### ตัวอย่าง 2.1: การรวมแรง 2 มิติด้วยวิธีองค์ประกอบมุมฉาก

แรง $\mathbf{F}_1 = 600\ \text{N}$ ทำมุม $30^\circ$ เหนือแกน $+x$ (จตุภาคที่ 1) และแรง $\mathbf{F}_2 = 500\ \text{N}$ ทำมุมสามเหลี่ยม $3\text{–}4\text{–}5$ ไปทางซ้ายและขึ้นบน (ด้านแนวนอน $3$, แนวตั้ง $4$, จตุภาคที่ 2) จงหาขนาดและทิศทางของแรงลัพธ์ $\mathbf{F}_R$

<details><summary>ขั้นตอนการคำนวณและคำตอบ</summary>

1. แยกองค์ประกอบตามแกน $x$ และ $y$ (กำหนดทิศขวา $+x$, ขึ้น $+y$):
   - $F_{1x} = +600\cos 30^\circ = +519.62\ \text{N}$
   - $F_{1y} = +600\sin 30^\circ = +300.00\ \text{N}$
   - $F_{2x} = -500\left(\frac{3}{5}\right) = -300.00\ \text{N}$
   - $F_{2y} = +500\left(\frac{4}{5}\right) = +400.00\ \text{N}$
2. รวมองค์ประกอบแต่ละแกน:
   - $F_{Rx} = 519.62 - 300.00 = +219.62\ \text{N}$
   - $F_{Ry} = 300.00 + 400.00 = +700.00\ \text{N}$
3. หาขนาดและมุม:

$$F_R = \sqrt{(219.62)^2 + (700.00)^2} = \sqrt{48\ 233 + 490\ 000} = 733.6\ \text{N} \approx 734\ \text{N}$$

$$\theta = \tan^{-1}\left(\frac{700.00}{219.62}\right) = 72.58^\circ \approx 72.6^\circ \quad (\text{ทวนเข็มจากแกน } +x)$$

</details>

### ตัวอย่าง 2.2: แรงตามแนวเส้นในปริภูมิ 3 มิติ

สายเคเบิลยึดเสาจากจุด $A(0, -3, 4)\ \text{m}$ ไปยังจุด $B(2, 3, 1)\ \text{m}$ มีแรงดึงในสายขนาด $F = 700\ \text{N}$ จงเขียนเวกเตอร์แรง $\mathbf{F}$ และหามุมทิศทาง $\alpha, \beta, \gamma$

<details><summary>ขั้นตอนการคำนวณและคำตอบ</summary>

1. หาเวกเตอร์บอกตำแหน่ง $\mathbf{r}_{AB} = \mathbf{r}_B - \mathbf{r}_A$:

$$\mathbf{r}_{AB} = (2 - 0)\mathbf{i} + (3 - (-3))\mathbf{j} + (1 - 4)\mathbf{k} = 2\mathbf{i} + 6\mathbf{j} - 3\mathbf{k}\ \text{m}$$

2. หาความยาว $r_{AB}$ และเวกเตอร์หนึ่งหน่วย $\mathbf{u}_{AB}$:

$$r_{AB} = \sqrt{2^2 + 6^2 + (-3)^2} = \sqrt{4 + 36 + 9} = \sqrt{49} = 7\ \text{m}$$

$$\mathbf{u}_{AB} = \frac{2}{7}\mathbf{i} + \frac{6}{7}\mathbf{j} - \frac{3}{7}\mathbf{k}$$

3. เวกเตอร์แรง $\mathbf{F} = F\,\mathbf{u}_{AB}$:

$$\mathbf{F} = 700\left(\frac{2}{7}\mathbf{i} + \frac{6}{7}\mathbf{j} - \frac{3}{7}\mathbf{k}\right) = \{200\mathbf{i} + 600\mathbf{j} - 300\mathbf{k}\}\ \text{N}$$

4. หามุมทิศทางจาก $\cos\alpha = 2/7$, $\cos\beta = 6/7$, $\cos\gamma = -3/7$:

$$\alpha = \cos^{-1}(2/7) = 73.4^\circ, \quad \beta = \cos^{-1}(6/7) = 31.0^\circ, \quad \gamma = \cos^{-1}(-3/7) = 115^\circ$$

</details>

### ตัวอย่าง 2.3: การแตกแรงขนานและตั้งฉากแนวเส้นด้วย Dot Product

แรง $\mathbf{F} = \{300\mathbf{i} - 200\mathbf{j} + 600\mathbf{k}\}\ \text{N}$ กระทำที่จุด $O$ จงหาขนาดขององค์ประกอบแรงที่ขนานและตั้งฉากกับแนวท่อ $OA$ ซึ่งมีจุด $A(2, 2, 1)\ \text{m}$

<details><summary>ขั้นตอนการคำนวณและคำตอบ</summary>

1. ขนาดของ $\mathbf{F}$: $F = \sqrt{300^2 + (-200)^2 + 600^2} = \sqrt{90000 + 40000 + 360000} = 700\ \text{N}$
2. เวกเตอร์หนึ่งหน่วยของแนวท่อ $OA$:

$$\mathbf{r}_{OA} = 2\mathbf{i} + 2\mathbf{j} + 1\mathbf{k}\ \text{m}, \quad r_{OA} = \sqrt{2^2+2^2+1^2} = 3\ \text{m}, \quad \mathbf{u}_{OA} = \frac{2}{3}\mathbf{i} + \frac{2}{3}\mathbf{j} + \frac{1}{3}\mathbf{k}$$

3. ขนาดองค์ประกอบตามแนวท่อ ($F_\parallel = \mathbf{F}\cdot\mathbf{u}_{OA}$):

$$F_\parallel = (300)\left(\frac{2}{3}\right) + (-200)\left(\frac{2}{3}\right) + (600)\left(\frac{1}{3}\right) = 200 - 133.33 + 200 = 266.7\ \text{N} \approx 267\ \text{N}$$

4. ขนาดองค์ประกอบตั้งฉากกับท่อ ($F_\perp$):

$$F_\perp = \sqrt{F^2 - F_\parallel^2} = \sqrt{700^2 - 266.67^2} = \sqrt{490\ 000 - 71\ 111} = 647.2\ \text{N} \approx 647\ \text{N}$$

</details>

## 6. สรุปและคำศัพท์สำคัญ

| คำศัพท์ | ความหมายสำคัญ |
|---|---|
| **Resultant Force ($\mathbf{F}_R$)** | แรงลัพธ์เดี่ยวที่ให้ผลภายนอกเทียบเท่าแรงทั้งหมด ($\sum\mathbf{F}$) |
| **Cartesian Vector** | การเขียนเวกเตอร์ในรูปผลรวมองค์ประกอบ $\mathbf{i}, \mathbf{j}, \mathbf{k}$ |
| **Direction Cosines** | โคไซน์แสดงทิศทาง $\cos\alpha, \cos\beta, \cos\gamma$ โดยผลรวมกำลังสอง $= 1$ |
| **Position Vector ($\mathbf{r}$)** | เวกเตอร์บอกตำแหน่งจากจุดหนึ่งไปยังอีกจุดหนึ่ง (ปลายลบต้น) |
| **Dot Product ($\mathbf{A}\cdot\mathbf{B}$)** | ผลคูณสเกลาร์ ใช้หามุมระหว่างเวกเตอร์และการฉายแรงตามแนวแกน |

## 7. คำถามทบทวนและแบบฝึกหัด

1. แรง 2 แรง $\mathbf{F}_1 = 300\ \text{N}$ และ $\mathbf{F}_2 = 400\ \text{N}$ ทำมุมต่อกัน $60^\circ$ จงหาขนาดของแรงลัพธ์โดยใช้กฎของโคไซน์ (สังเกตมุมในรูปสามเหลี่ยมแรงคือ $180^\circ - 60^\circ = 120^\circ$)

<details><summary>เฉลย</summary>

$$F_R = \sqrt{300^2 + 400^2 - 2(300)(400)\cos 120^\circ} = \sqrt{90\ 000 + 160\ 000 + 120\ 000} = \sqrt{370\ 000} \approx 608\ \text{N}$$

</details>

2. เวกเตอร์แรงขนาด $500\ \text{N}$ มีมุมทิศทาง $\alpha = 60^\circ$ และ $\beta = 45^\circ$ จงหามุม $\gamma$ ที่เป็นไปได้ทั้งหมด และเขียนแรง $\mathbf{F}$ เมื่อทราบว่าชี้ไปในทิศ $-z$ ($\gamma > 90^\circ$)

<details><summary>เฉลย</summary>

$$\cos^2 60^\circ + \cos^2 45^\circ + \cos^2\gamma = 1 \implies 0.25 + 0.50 + \cos^2\gamma = 1 \implies \cos\gamma = \pm 0.5$$

จะได้ $\gamma = 60^\circ$ หรือ $120^\circ$ เมื่อแรงชี้ทิศ $-z$ จึงเลือก $\gamma = 120^\circ$ ($\cos\gamma = -0.5$)  
ดังนั้น $\mathbf{F} = 500(\cos 60^\circ\mathbf{i} + \cos 45^\circ\mathbf{j} + \cos 120^\circ\mathbf{k}) = \{250\mathbf{i} + 354\mathbf{j} - 250\mathbf{k}\}\ \text{N}$

</details>

3. จงหามุมระหว่างเวกเตอร์ $\mathbf{A} = 3\mathbf{i} + 4\mathbf{j}$ และ $\mathbf{B} = -4\mathbf{i} + 3\mathbf{j} + 5\mathbf{k}$

<details><summary>เฉลย</summary>

$\mathbf{A}\cdot\mathbf{B} = (3)(-4) + (4)(3) + (0)(5) = -12 + 12 + 0 = 0$  
ดังนั้น $\cos\theta = 0 \implies \theta = 90^\circ$ (เวกเตอร์ทั้งสองตั้งฉากกัน!)

</details>
