export function cartpage() {
  document.querySelector('#app').innerHTML = `
    <div class="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 class="text-2xl font-bold text-slate-900">ตะกร้าสินค้า — I HAVE COM</h1>
      <p class="mt-2 text-slate-600">
        หน้ารวมรายการอุปกรณ์ไอทีที่เลือกซื้อ (เตรียมต่อยอดระบบตะกร้าในสัปดาห์ถัดไป)
      </p>
      <a href="/products" class="mt-5 inline-block text-sm font-semibold text-sky-700 underline">
        ← เลือกดูสินค้าเพิ่ม
      </a>
    </div>
  `
}