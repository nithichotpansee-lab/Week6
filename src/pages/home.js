export function homepage() {
  document.querySelector('#app').innerHTML = `
    <div class="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <span class="inline-block rounded bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
        ร้านขายอุปกรณ์ไอที &amp; ฮาร์ดแวร์คอมพิวเตอร์
      </span>
      <h1 class="mt-3 text-3xl font-bold text-slate-900">I HAVE COM</h1>
      <p class="mt-3 max-w-2xl text-slate-600">
        ร้านจำหน่ายอุปกรณ์ไอทีและฮาร์ดแวร์คอมพิวเตอร์ครบวงจร ทั้งการ์ดจอ ซีพียู แรม เมนบอร์ด รวมถึงอุปกรณ์เสริมต่างๆ เลือกดูสเปก จัดการตะกร้าสินค้า และดูแลข้อมูลร้านได้ง่ายในที่เดียว
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <a
          href="/products"
          class="rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
        >
          ไปหน้าสินค้า
        </a>
        <a
          href="/cart"
          class="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          ดูตะกร้าสินค้า
        </a>
      </div>
    </div>
  `
}