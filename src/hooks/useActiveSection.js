import { useEffect, useState } from 'react'

// Returns the id of the section the reader is currently in: the last section
// whose top edge has passed just below the fixed nav.
export default function useActiveSection(ids, offset = 120) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      let current = ''
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      })
      // at the very bottom of the page, the last section is the active one
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = ids[ids.length - 1]
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids, offset])

  return active
}
