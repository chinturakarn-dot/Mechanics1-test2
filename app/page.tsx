import Link from "next/link";
import { BookOpen, FlaskConical, ClipboardCheck, PenSquare, ArrowRight, GraduationCap, Calculator } from "lucide-react";
import { modules, colorMap } from "@/lib/modules-data";
import { course } from "@/lib/course";
import ModuleIcon from "@/components/ModuleIcon";

const stats = [
  { label: "หน่วยการเรียนรู้", value: "9 หน่วย", icon: BookOpen, color: "text-blue-600 dark:text-blue-400" },
  { label: "ใบงานฝึกปฏิบัติ", value: "9 ใบงาน", icon: FlaskConical, color: "text-green-600 dark:text-green-400" },
  { label: "แบบทบทวน (1 หน้า)", value: "9 ชุด", icon: ClipboardCheck, color: "text-orange-600 dark:text-orange-400" },
  { label: "แบบทดสอบออนไลน์", value: "180 ข้อ", icon: PenSquare, color: "text-purple-600 dark:text-purple-400" },
];

const clos = [
  { id: "CLO1", text: "อธิบายนิยาม แนวคิดพื้นฐาน ระบบหน่วย กฎการเคลื่อนที่ของนิวตัน และหลักการเบื้องต้นของกลศาสตร์วิศวกรรม" },
  { id: "CLO2", text: "ประยุกต์ใช้เวกเตอร์และหลักการกลศาสตร์คำนวณแรงลัพธ์ โมเมนต์ แรงคู่ควบ และสมดุลของอนุภาคและวัตถุแข็งเกร็ง" },
  { id: "CLO3", text: "วิเคราะห์ระบบแรง เขียนแผนภาพวัตถุอิสระ (FBD) วิเคราะห์โครงถัก และแก้ปัญหาความเสียดทาน ลิ่ม และสกรู" },
  { id: "CLO4", text: "ประยุกต์ใช้หลักการงานเสมือน พลังงานศักย์ และวิเคราะห์เสถียรภาพของสมดุลในระบบกลไกได้" },
  { id: "CLO5", text: "อธิบายหลักการพลศาสตร์เบื้องต้นและความสัมพันธ์ตำแหน่ง ความเร็ว และความเร่งในการเคลื่อนที่วิถีตรง" },
];

const textbooks = [
  "Hibbeler, R. C. Engineering Mechanics: Statics (13th ed.). Prentice Hall, 2013.",
  "Hibbeler, R. C. Engineering Mechanics: Dynamics (12th ed.). Prentice Hall, 2010.",
  "Beer, F. P., Johnston, E. R., Mazurek, D. F., & Eisenberg, E. R. Vector Mechanics for Engineers: Statics (9th ed.). McGraw-Hill, 2010.",
  "Meriam, J. L., & Kraige, L. G. Engineering Mechanics: Statics & Dynamics (7th ed.). Wiley, 2012.",
  "รศ.ดร. ก่อเกียรติ บุญชูกุศล. กลศาสตร์วิศวกรรม ภาคสถิตยศาสตร์ (Engineering Mechanics: Statics). คณะวิศวกรรมศาสตร์ มหาวิทยาลัยขอนแก่น.",
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <section className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium mb-4">
          <span>{course.code}</span>
          <span>·</span>
          <span>{course.credits}</span>
          <span>·</span>
          <span>{course.faculty}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
          {course.titleTh}
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-4">
          {course.titleEn} — {course.part}
        </p>

        <p className="text-gray-600 dark:text-gray-400 max-w-3xl mb-6 leading-relaxed">
          เรียนรู้หลักการกลศาสตร์วิศวกรรมตั้งแต่ระบบหน่วย เวกเตอร์แรง สมดุลของอนุภาค โมเมนต์และแรงคู่ควบ
          สมดุลของวัตถุแข็งเกร็ง การวิเคราะห์โครงถัก ความเสียดทาน งานเสมือน และพลศาสตร์วิถีตรงเบื้องต้น
          ครบ 9 หน่วยการเรียนรู้ ตามเอกสารคำสอนปีการศึกษา {course.year} พร้อมใบงานคำนวณ แผนภาพ FBD และแบบทดสอบออนไลน์
        </p>

        <div className="flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
          <span>ผู้สอน/ผู้เรียบเรียง: <strong className="text-gray-800 dark:text-gray-200">{course.instructor}</strong></span>
          <span>·</span>
          <span>หลักสูตร: {course.program}</span>
          <span>·</span>
          <span>วิชาบังคับก่อน: {course.prerequisite}</span>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
          >
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Exam prep & Calc examples banners */}
      <section className="grid sm:grid-cols-2 gap-4 mb-10">
        <Link
          href="/exam-prep"
          className="group flex flex-col justify-between gap-3 p-5 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-gradient-to-br from-amber-50 to-orange-50/60 dark:from-amber-950/30 dark:to-orange-950/20 hover:shadow-md transition-all"
        >
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 flex-shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                แนวทางเตรียมสอบกลางภาค &amp; ปลายภาค
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                ตารางสอบสัปดาห์ที่ 8 และ 17 โครงสร้างคะแนน เกณฑ์ผ่าน และชุดแนวข้อสอบอัตนัยแสดงวิธีทำพร้อมเฉลยละเอียด
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-300 self-end">
            ดูแนวทางเตรียมสอบ <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </Link>

        <Link
          href="/calc-examples"
          className="group flex flex-col justify-between gap-3 p-5 rounded-xl border border-sky-200 dark:border-sky-800/70 bg-gradient-to-br from-sky-50 to-indigo-50/60 dark:from-sky-950/30 dark:to-indigo-950/20 hover:shadow-md transition-all"
        >
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-lg bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 flex-shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                รวมตัวอย่างโจทย์คำนวณ (หน่วยที่ 1–9)
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                โจทย์คำนวณมาตรฐานทั้ง 9 หน่วย พร้อมแผนภาพ FBD และเวกเตอร์ วิธีทำทีละขั้น และสรุปคำตอบที่ตรวจสอบแล้ว
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-300 self-end">
            ฝึกทำโจทย์คำนวณ <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </Link>
      </section>

      {/* Modules grid */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">หน่วยการเรียนรู้ทั้งหมด</h2>
          <span className="text-xs text-gray-500 dark:text-gray-400">15 สัปดาห์เรียน + 2 สัปดาห์สอบ</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const colors = colorMap[mod.color] ?? colorMap.blue;
            return (
              <div
                key={mod.id}
                className="group flex flex-col rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${colors.bg} ${colors.text}`}>
                    <ModuleIcon name={mod.icon} className="w-5 h-5" />
                  </span>
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${colors.badge}`}>
                    สัปดาห์ {mod.week} · {mod.clo}
                  </span>
                </div>

                <Link href={`/module/${mod.id}`} className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-0.5">
                    หน่วยที่ {mod.id}: {mod.titleTh}
                  </h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{mod.titleEn}</p>
                </Link>

                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4 flex-1">
                  {mod.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-800 text-[11px]">
                  <Link
                    href={`/module/${mod.id}`}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 font-medium"
                  >
                    เนื้อหา <ArrowRight className="w-3 h-3" />
                  </Link>
                  <Link
                    href={`/lab/${mod.id}`}
                    className="px-2 py-1 rounded bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/50 font-medium"
                  >
                    Lab
                  </Link>
                  <a
                    href={`/api/content/SHEET/${mod.reviewSheet}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-1 rounded bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-900/50 font-medium"
                  >
                    Review
                  </a>
                  <Link
                    href={`/exam/${mod.id}`}
                    className="px-2 py-1 rounded bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/50 font-medium"
                  >
                    Exam
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Syllabus info */}
      <section className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">ผลลัพธ์การเรียนรู้ระดับรายวิชา (CLOs)</h2>
          <div className="space-y-2">
            {clos.map((clo) => {
              const related = modules.filter((m) => m.clo.split(",").map((s) => s.trim()).includes(clo.id));
              return (
                <div key={clo.id} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{clo.id}</span>
                  <p className="text-xs text-gray-700 dark:text-gray-300 mt-0.5">{clo.text}</p>
                  <p className="text-[11px] text-gray-400 mt-1">
                    หน่วยที่สอดคล้อง: {related.map((m) => m.id).join(", ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">ตำราและเอกสารอ้างอิงหลัก</h2>
          <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400 mb-4">
            {textbooks.map((book) => (
              <li key={book} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 leading-relaxed">
                {book}
              </li>
            ))}
          </ul>
          <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 text-xs text-gray-700 dark:text-gray-300 space-y-1">
            <p className="font-semibold text-blue-800 dark:text-blue-300">โครงสร้างการประเมินผลตาม มคอ.3</p>
            <p>• แบบทดสอบแต่ละหน่วย (9 หน่วย): <strong>70%</strong> (เกณฑ์ผ่าน ≥ 50%)</p>
            <p>• ผลงานที่ได้รับมอบหมาย / แบบฝึกหัด: <strong>20%</strong> (เกณฑ์ผ่าน ≥ 60%)</p>
            <p>• จิตพิสัย การเข้าชั้นเรียน และความรับผิดชอบ: <strong>10%</strong> (เกณฑ์ผ่าน ≥ 80%)</p>
          </div>
        </div>
      </section>
    </div>
  );
}
