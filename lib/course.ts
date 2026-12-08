// ข้อมูลรายวิชาตาม มคอ.3 (สวท.3) — ใช้ร่วมกันทุกหน้า
export const course = {
  code: "EN-001-004",
  titleTh: "กลศาสตร์วิศวกรรม 1",
  titleEn: "Engineering Mechanics 1",
  part: "Statics & Dynamics",
  instructor: "ผศ.ดร. ชินภัทร ธุระการ",
  program: "สาขาวิชาวิศวกรรมเครื่องกลและเมคคาทรอนิกส์",
  faculty: "คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม มหาวิทยาลัยกาฬสินธุ์",
  credits: "3(3-0-6)",
  prerequisite: "SC-071-003 ฟิสิกส์ 1 (Physics 1)",
  year: "2569",
  githubRepo: "chinturakarn-dot/Mechanics1-test2",
  githubBranch: "main",
};

export const courseLabel = `${course.code} ${course.titleEn}`;
