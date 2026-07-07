export function createCursorFollower(cursorEl) {
  const target = { x: 0, y: 0 }
  const current = { x: 0, y: 0 }
  let rafId = null
  let hovered = false

  const onMouseMove = (e) => {
    target.x = e.clientX
    target.y = e.clientY
  }

  const tick = () => {
    const ease = 0.18
    current.x += (target.x - current.x) * ease
    current.y += (target.y - current.y) * ease
    const scale = hovered ? 1 : 0.96
    cursorEl.style.transform = `translate(${current.x}px, ${current.y}px) translate(-50%, -50%) scale(${scale})`
    rafId = requestAnimationFrame(tick)
  }

  window.addEventListener('mousemove', onMouseMove)
  rafId = requestAnimationFrame(tick)

  return {
    setHovered(state) { hovered = state },
    destroy() {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId)
    },
  }
}
