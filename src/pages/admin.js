export function adminpage() {
  document.querySelector('#app').innerHTML = `
    <div class="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 class="text-2xl font-bold text-slate-900">หน้าแอดมิน — I HAVE COM</h1>
      <p class="mt-2 text-slate-600">
        ส่วนจัดการข้อมูลอุปกรณ์ไอทีของร้าน (เตรียมเพิ่มฟอร์มและระบบจัดการข้อมูลในสัปดาห์ถัดไป)
      </p>
      <a href="/" class="mt-5 inline-block text-sm font-semibold text-sky-700 underline">
        ← กลับหน้าแรก
      </a>
    </div>
  `
}