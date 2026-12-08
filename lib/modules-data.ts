export interface ModuleData {
  id: string;
  week: string;
  titleTh: string;
  titleEn: string;
  description: string;
  clo: string;
  llos: string[];
  topics: string[];
  labTitle: string;
  reviewSheet: string;
  icon: string;
  color: string;
}

export const modules: ModuleData[] = [
  {
    id: "01",
    week: "1 (3 คาบ)",
    titleTh: "หลักการเบื้องต้นของกลศาสตร์",
    titleEn: "Basic Principles of Mechanics",
    description:
      "ขอบเขตของกลศาสตร์วิศวกรรม ปริมาณพื้นฐาน แบบจำลองอุดมคติ กฎการเคลื่อนที่ของนิวตัน กฎความโน้มถ่วง ระบบหน่วย SI และ FPS การแปลงหน่วย และเลขนัยสำคัญ",
    clo: "CLO1",
    llos: ["LLO1-1", "LLO1-2", "LLO1-3"],
    topics: [
      "สาขาของกลศาสตร์วิศวกรรม",
      "ปริมาณพื้นฐานและแบบจำลองอุดมคติ",
      "กฎการเคลื่อนที่ของนิวตันและความโน้มถ่วง",
      "ระบบหน่วย SI และ FPS",
      "การแปลงหน่วย ความสอดคล้องเชิงมิติ และเลขนัยสำคัญ",
    ],
    labTitle: "การแปลงหน่วย เลขนัยสำคัญ และความสอดคล้องเชิงมิติ",
    reviewSheet: "review_sheet_01.html",
    icon: "Ruler",
    color: "slate",
  },
  {
    id: "02",
    week: "2–3 (6 คาบ)",
    titleTh: "แรงและผลลัพธ์ของแรง",
    titleEn: "Forces and Force Resultants",
    description:
      "ชนิดของแรงในวิศวกรรม การรวมแรงในระนาบ 2 มิติ เวกเตอร์คาร์ทีเซียน 3 มิติ โคไซน์แสดงทิศทาง เวกเตอร์บอกตำแหน่ง แรงตามแนวเส้น และผลคูณเชิงสเกลาร์",
    clo: "CLO2",
    llos: ["LLO2-1", "LLO2-2", "LLO2-3"],
    topics: [
      "ความหมายและชนิดของแรง (ภายใน–ภายนอก)",
      "การรวมแรงที่อยู่ในระนาบเดียวกัน (2D)",
      "เวกเตอร์คาร์ทีเซียน 3 มิติและโคไซน์แสดงทิศทาง",
      "เวกเตอร์บอกตำแหน่งและแรงตามแนวเส้น",
      "ผลคูณเชิงสเกลาร์ (Dot Product) และการฉายแรง",
    ],
    labTitle: "การแยกแรง 3 มิติ แรงลัพธ์ และผลคูณเชิงสเกลาร์",
    reviewSheet: "review_sheet_02.html",
    icon: "ArrowUpRight",
    color: "blue",
  },
  {
    id: "03",
    week: "4–5 (6 คาบ)",
    titleTh: "สมดุลของอนุภาค",
    titleEn: "Equilibrium of a Particle",
    description:
      "เงื่อนไขสมดุลของอนุภาค หลักการเขียนแผนภาพวัตถุอิสระ (FBD) แรงในสปริงและสายเคเบิล-รอก และการแก้สมการสมดุลในระบบแรง 2 มิติและ 3 มิติ",
    clo: "CLO2, CLO3",
    llos: ["LLO3-1", "LLO3-2", "LLO3-3"],
    topics: [
      "เงื่อนไขสมดุลของอนุภาค (ΣF = 0)",
      "แผนภาพวัตถุอิสระ (Free-Body Diagram)",
      "แรงในสปริงเชิงเส้น สายเคเบิล และรอก",
      "การแก้ปัญหาสมดุลในระนาบ 2 มิติ",
      "การแก้ปัญหาสมดุลในปริภูมิ 3 มิติ",
    ],
    labTitle: "สมดุลของอนุภาค ระบบสายเคเบิลและรอก 2D–3D",
    reviewSheet: "review_sheet_03.html",
    icon: "Scale",
    color: "teal",
  },
  {
    id: "04",
    week: "6–7 (6 คาบ)",
    titleTh: "โมเมนต์ของแรง",
    titleEn: "Moments of Forces",
    description:
      "โมเมนต์ของแรงแบบสเกลาร์ 2 มิติ ผลคูณเชิงเวกเตอร์ โมเมนต์แบบเวกเตอร์ 3 มิติ โมเมนต์รอบแกนที่กำหนด โมเมนต์ของแรงคู่ควบ และการลดรูประบบแรง",
    clo: "CLO2",
    llos: ["LLO4-1", "LLO4-2", "LLO4-3"],
    topics: [
      "โมเมนต์ของแรง – รูปสมการสเกลาร์ (2D)",
      "ผลคูณเชิงเวกเตอร์ (Cross Product)",
      "โมเมนต์ของแรง – รูปสมการเวกเตอร์ (3D)",
      "โมเมนต์รอบแกนที่กำหนด (Scalar Triple Product)",
      "แรงคู่ควบและการลดรูประบบแรงและแรงคู่ควบ",
    ],
    labTitle: "โมเมนต์ 3 มิติ แรงคู่ควบ และการลดรูประบบแรง",
    reviewSheet: "review_sheet_04.html",
    icon: "RotateCw",
    color: "purple",
  },
  {
    id: "05",
    week: "9–10 (6 คาบ)",
    titleTh: "สมดุลของวัตถุแข็งเกร็ง",
    titleEn: "Equilibrium of a Rigid Body",
    description:
      "หลักการสมดุลของวัตถุแข็งเกร็ง ชนิดของจุดรองรับและแรงปฏิกิริยา แผนภาพวัตถุอิสระ 2D และ 3D ชิ้นส่วนรับแรงสองแรง-สามแรง และสมการสมดุลทั้ง 6 สมการ",
    clo: "CLO2, CLO3",
    llos: ["LLO5-1", "LLO5-2", "LLO5-3"],
    topics: [
      "เงื่อนไขสมดุลของวัตถุแข็งเกร็ง",
      "แรงปฏิกิริยาและแผนภาพวัตถุอิสระ 2 มิติ",
      "สมการสมดุล 2 มิติและชิ้นส่วนรับแรง 2–3 แรง",
      "จุดรองรับและแผนภาพวัตถุอิสระ 3 มิติ",
      "สมการสมดุลในพิกัดสามมิติ (6 สมการ)",
    ],
    labTitle: "แรงปฏิกิริยาคาน 2 มิติ และเพลา–แบริ่ง 3 มิติ",
    reviewSheet: "review_sheet_05.html",
    icon: "Boxes",
    color: "indigo",
  },
  {
    id: "06",
    week: "11–12 (6 คาบ)",
    titleTh: "การวิเคราะห์โครงสร้าง",
    titleEn: "Structural Analysis",
    description:
      "สมมติฐานและเกณฑ์เสถียรภาพของโครงถักอย่างง่าย แรงดึงและแรงอัด การวิเคราะห์ด้วยวิธีจุดต่อ ชิ้นส่วนแรงเป็นศูนย์ วิธีภาคตัด และโครงถักสามมิติ",
    clo: "CLO3",
    llos: ["LLO6-1", "LLO6-2", "LLO6-3"],
    topics: [
      "โครงถักอย่างง่าย (Simple Truss: m + 3 = 2n)",
      "วิธีจุดต่อ (Method of Joints)",
      "ชิ้นส่วนที่มีแรงเป็นศูนย์ (Zero-Force Members)",
      "วิธีภาคตัด (Method of Sections)",
      "โครงถักสามมิติ (Space Trusses)",
    ],
    labTitle: "การวิเคราะห์แรงในโครงถัก 2 มิติด้วยวิธีจุดต่อและภาคตัด",
    reviewSheet: "review_sheet_06.html",
    icon: "Triangle",
    color: "green",
  },
  {
    id: "07",
    week: "13–14 (6 คาบ)",
    titleTh: "ความเสียดทาน",
    titleEn: "Friction",
    description:
      "กฎความเสียดทานแห้งแบบคูลอมบ์ สัมประสิทธิ์ความเสียดทานสถิตและจลน์ มุมเสียดทาน การตรวจสอบการไถลและการพลิกคว่ำ ปัญหาลิ่ม และสกรูเกลียวเหลี่ยม",
    clo: "CLO3",
    llos: ["LLO7-1", "LLO7-2"],
    topics: [
      "ความเสียดทานแห้ง (สถิต–จลน์) และกฎคูลอมบ์",
      "มุมเสียดทานและมุมลาดวิกฤต",
      "ปัญหาสมดุล การไถล และการพลิกคว่ำ",
      "การวิเคราะห์ลิ่ม (Wedges) และภาวะล็อกตัวเอง",
      "แรงเสียดทานบนสกรูเกลียวเหลี่ยม (Square-Threaded Screws)",
    ],
    labTitle: "การวิเคราะห์ความเสียดทาน การพลิกคว่ำ ลิ่ม และสกรู",
    reviewSheet: "review_sheet_07.html",
    icon: "Layers",
    color: "orange",
  },
  {
    id: "08",
    week: "15 (3 คาบ)",
    titleTh: "งานเสมือน",
    titleEn: "Virtual Work",
    description:
      "นิยามงานจริงและงานเสมือน หลักการของงานเสมือนสำหรับระบบวัตถุแข็งเกร็ง 1 องศาอิสระ แรงอนุรักษ์ พลังงานศักย์โน้มถ่วง–ยืดหยุ่น และเสถียรภาพของสมดุล",
    clo: "CLO4",
    llos: ["LLO8-1", "LLO8-2"],
    topics: [
      "นิยามงานจริงและงานเสมือน (δU)",
      "หลักการของงานเสมือน (δU = 0)",
      "การวิเคราะห์กลไกที่เชื่อมต่อกัน (1 DOF)",
      "แรงอนุรักษ์และฟังก์ชันพลังงานศักย์ (V = Vg + Ve)",
      "การจำแนกเสถียรภาพของสมดุล (d²V/dq²)",
    ],
    labTitle: "หลักการงานเสมือนและเสถียรภาพพลังงานศักย์",
    reviewSheet: "review_sheet_08.html",
    icon: "TrendingUp",
    color: "rose",
  },
  {
    id: "09",
    week: "16 (3 คาบ)",
    titleTh: "พลศาสตร์เบื้องต้น",
    titleEn: "Introduction to Dynamics",
    description:
      "ความหมายของจลนศาสตร์และจลนพลศาสตร์ ความสัมพันธ์เชิงอนุพันธ์และปริพันธ์ของตำแหน่ง ความเร็ว ความเร่ง การเคลื่อนที่วิถีตรง และการวิเคราะห์ด้วยกราฟ",
    clo: "CLO5",
    llos: ["LLO9-1", "LLO9-2"],
    topics: [
      "จลนศาสตร์ (Kinematics) และจลนพลศาสตร์ (Kinetics)",
      "สมการจลนศาสตร์: ตำแหน่ง ความเร็ว ความเร่ง",
      "การเคลื่อนที่วิถีตรงความเร่งคงที่และแปรผัน a(t), a(s), a(v)",
      "การวิเคราะห์กราฟ s–t, v–t, a–t (ความชันและพื้นที่ใต้กราฟ)",
      "การวิเคราะห์กราฟ a–s และ v–s",
    ],
    labTitle: "จลนศาสตร์วิถีตรงและการวิเคราะห์กราฟการเคลื่อนที่",
    reviewSheet: "review_sheet_09.html",
    icon: "Gauge",
    color: "cyan",
  },
];

export function getModuleById(id: string): ModuleData | undefined {
  return modules.find((m) => m.id === id);
}

export const colorMap: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  slate: {
    bg: "bg-slate-50 dark:bg-slate-900/40",
    text: "text-slate-700 dark:text-slate-300",
    border: "border-slate-200 dark:border-slate-700",
    badge: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  },
  blue: {
    bg: "bg-blue-50 dark:bg-blue-950/40",
    text: "text-blue-700 dark:text-blue-300",
    border: "border-blue-200 dark:border-blue-800",
    badge: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  },
  green: {
    bg: "bg-green-50 dark:bg-green-950/40",
    text: "text-green-700 dark:text-green-300",
    border: "border-green-200 dark:border-green-800",
    badge: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  },
  yellow: {
    bg: "bg-amber-50 dark:bg-amber-950/40",
    text: "text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-800",
    badge: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  },
  red: {
    bg: "bg-red-50 dark:bg-red-950/40",
    text: "text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-800",
    badge: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-950/40",
    text: "text-purple-700 dark:text-purple-300",
    border: "border-purple-200 dark:border-purple-800",
    badge: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  },
  teal: {
    bg: "bg-teal-50 dark:bg-teal-950/40",
    text: "text-teal-700 dark:text-teal-300",
    border: "border-teal-200 dark:border-teal-800",
    badge: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
  },
  indigo: {
    bg: "bg-indigo-50 dark:bg-indigo-950/40",
    text: "text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-200 dark:border-indigo-800",
    badge: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  },
  orange: {
    bg: "bg-orange-50 dark:bg-orange-950/40",
    text: "text-orange-700 dark:text-orange-300",
    border: "border-orange-200 dark:border-orange-800",
    badge: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  },
  rose: {
    bg: "bg-rose-50 dark:bg-rose-950/40",
    text: "text-rose-700 dark:text-rose-300",
    border: "border-rose-200 dark:border-rose-800",
    badge: "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
  },
  cyan: {
    bg: "bg-cyan-50 dark:bg-cyan-950/40",
    text: "text-cyan-700 dark:text-cyan-300",
    border: "border-cyan-200 dark:border-cyan-800",
    badge: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
  },
};
