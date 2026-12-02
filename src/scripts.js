const node = document.querySelector('[js-emoji]')
const emojis = ['🌵', '🌴', '🌳', '🌲', '🍁', '🍂', '🌿']
node.textContent = emojis[Math.floor(Math.random() * emojis.length)]
node.classList.add('emoji--pop')
node.addEventListener('animationend', () => node.classList.remove('emoji--pop'), { once: true })

const hint = document.querySelector('[js-hint]')
hint.addEventListener('click', () => {
  hint.setAttribute('aria-expanded', hint.getAttribute('aria-expanded') !== 'true')
})
document.addEventListener('click', event => {
  if (!hint.contains(event.target)) hint.setAttribute('aria-expanded', 'false')
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hint.setAttribute('aria-expanded', 'false')
})
