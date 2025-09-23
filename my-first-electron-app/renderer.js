window.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('primaryBtn')
  if (btn) {
    btn.addEventListener('click', () => {
      btn.textContent = typeof window.electronAPI?.ping === 'function' ? window.electronAPI.ping() : 'clicked'
    })
  }
})



