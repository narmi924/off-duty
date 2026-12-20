import works from './works.js'

const $ = selector => document.querySelector(selector)
const nav = $('nav')
const stage = $('#stage')
const source = $('#source')
const dialog = $('dialog')
const code = $('textarea')
const copy = $('#copy')
const language = $('#language')
let chinese = localStorage.getItem('language') === 'zh'
let current
let copiedTimer

const label = (en, zh) => chinese ? zh : en
const nameOf = work => work[chinese ? 2 : 1]
const link = i => '#' + works[(i + works.length) % works.length][0]

const rows = works.map((_, i) => {
  const row = document.createElement('a')
  row.href = link(i)
  const number = document.createElement('span')
  number.textContent = String(i + 1).padStart(2, '0')
  row.append(number, document.createTextNode(''))
  nav.append(row)
  return row
})

function fadeEnd() {
  nav.classList.toggle('more', nav.scrollHeight - nav.clientHeight - nav.scrollTop > 1)
}

function reveal() {
  const row = rows[current]
  const list = nav.getBoundingClientRect()
  const rect = row.getBoundingClientRect()
  if (rect.top < list.top || rect.bottom > list.bottom - 32) {
    const middle = Math.floor(list.height / rect.height / 2)
    const first = rows[Math.max(0, current - middle)]
    nav.scrollTop += first.getBoundingClientRect().top - list.top
  }
  fadeEnd()
}

function title() {
  const name = nameOf(works[current])
  document.title = name + ' — Off Duty · ' + label('Interactive art for GitHub READMEs', 'GitHub README 交互作品')
  stage.setAttribute('aria-label', name)
}

function translate() {
  document.documentElement.lang = label('en', 'zh-Hans')
  language.lang = label('zh-Hans', 'en')
  language.textContent = label('中文', 'English')
  $('#about').textContent = label('For GitHub READMEs', 'GitHub README 交互作品')
  nav.setAttribute('aria-label', label('Works', '作品目录'))
  source.textContent = label('Source', '源码')
  $('#prev').setAttribute('aria-label', label('Previous', '上一件'))
  $('#next').setAttribute('aria-label', label('Next', '下一件'))
  $('#close').setAttribute('aria-label', label('Close', '关闭'))
  rows.forEach((row, i) => row.lastChild.textContent = nameOf(works[i]))
}

language.onclick = () => {
  chinese = !chinese
  localStorage.setItem('language', label('en', 'zh'))
  translate()
  title()
  reveal()
}

source.onclick = () => {
  clearTimeout(copiedTimer)
  copy.textContent = label('Copy Markdown', '复制 Markdown')
  dialog.showModal()
  code.scrollTop = 0
}
$('#close').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target !== dialog) return
  const box = dialog.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close()
}
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(code.value)
    copy.textContent = label('Copied', '已复制')
  } catch {
    code.select()
    copy.textContent = label('Copy selection', '请复制选中内容')
  }
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => copy.textContent = label('Copy Markdown', '复制 Markdown'), 1600)
}

// Only the bundled works can be rendered. The URL selects a name from the index.
mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'antiscript',
  flowchart: { diagramPadding: 48 },
  suppressErrorRendering: true
})

async function show() {
  const index = Math.max(0, works.findIndex(([slug]) => '#' + slug === location.hash))
  if (current === index) return
  if (dialog.open) dialog.close()
  if (current !== undefined) rows[current].removeAttribute('aria-current')
  current = index
  const [slug] = works[current]
  rows[current].setAttribute('aria-current', 'true')
  $('#prev').href = link(current - 1)
  $('#next').href = link(current + 1)
  $('#filename').textContent = slug + '.md'
  source.disabled = true
  title()
  reveal()

  try {
    const response = await fetch('works/' + slug + '.md')
    if (!response.ok) throw new Error(response.statusText)
    const markdown = await response.text()
    if (current !== index) return
    code.value = markdown
    source.disabled = false
    const diagram = markdown.trim().slice('```mermaid'.length, -3).trim()
    const { svg } = await mermaid.render('piece' + index, diagram)
    if (current !== index) return
    stage.dataset.work = slug
    stage.innerHTML = svg
  } catch (error) {
    if (current !== index) return
    const message = document.createElement('p')
    message.textContent = label('Couldn’t load this piece.', '作品加载失败。')
    stage.replaceChildren(message)
    console.error(error)
  }
}

document.addEventListener('keydown', event => {
  if (dialog.open || event.ctrlKey || event.metaKey || event.altKey) return
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault()
    location.hash = link(current + (event.key === 'ArrowRight' ? 1 : -1))
    if (nav.contains(document.activeElement)) rows.find(row => row.hash === location.hash).focus({ preventScroll: true })
  }
})
nav.addEventListener('scroll', fadeEnd)
window.addEventListener('resize', reveal)
window.addEventListener('hashchange', show)
translate()
show()
