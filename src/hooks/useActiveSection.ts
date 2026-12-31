import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.32
      let current = ''

      for (const id of ids) {
        if (id === 'top') continue
        const node = document.getElementById(id)
        if (!node) continue
        if (node.getBoundingClientRect().top <= marker) current = id
      }

      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
