import './style.css'
import { homepage } from './pages/home.js'
import { productspage } from './pages/products.js'
import { cartpage } from './pages/cart.js'
import { adminpage } from './pages/admin.js'

function updateActiveNav(currentPath) {
  const links = document.querySelectorAll('header nav a')
  links.forEach((link) => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('text-sky-400', 'font-semibold')
      link.classList.remove('text-slate-200')
    } else {
      link.classList.remove('text-sky-400', 'font-semibold')
      link.classList.add('text-slate-200')
    }
  })
}

function render() {
  const path = window.location.pathname
  console.log(path)

  updateActiveNav(path)

  if (path === '/') {
    homepage()
  } else if (path === '/products') {
    productspage()
  } else if (path === '/cart') {
    cartpage()
  } else if (path === '/admin') {
    adminpage()
  } else {
    document.querySelector('#app').innerHTML = `
      <div class="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 class="text-2xl font-bold text-slate-900">ไม่พบหน้า</h1>
        <p class="mt-2 text-slate-600">ไม่พบเส้นทาง ${path}</p>
        <a href="/" class="mt-5 inline-block text-sm font-semibold text-sky-700 underline">
          กลับหน้าแรก
        </a>
      </div>
    `
  }
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a')
  if (!link) return

  const href = link.getAttribute('href')
  if (href && href.startsWith('/')) {
    e.preventDefault()
    window.history.pushState({}, '', href)
    render()
  }
})

window.addEventListener('popstate', render)

render()