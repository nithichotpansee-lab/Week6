export function productspage() {
  document.querySelector('#app').innerHTML = `
    <div class="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 class="text-2xl font-bold text-slate-900">รายการอุปกรณ์ไอที — I HAVE COM</h1>
      <p class="mt-2 text-slate-600">
        หน้าแสดงรายการสินค้า การ์ดจอ ซีพียู ฮาร์ดแวร์ และอุปกรณ์เสริมพร้อมสเปกและราคา (เตรียมต่อยอดการ์ดสินค้าในสัปดาห์ถัดไป)
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <a
          href="/cart"
          class="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
        >
          ไปหน้าตะกร้าสินค้า
        </a>
        <a
          href="/"
          class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          กลับหน้าแรก
        </a>
      </div>
    </div>
  `
}