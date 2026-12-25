import { navLinks } from '../data/portfolio'
import useScrolled from '../hooks/useScrolled'

export default function Navbar({ active }) {
  const scrolled = useScrolled(60)
  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <div className="nav-mark">
          <span className="dot-stack"><span /><span /><span /></span>
          SANJAY.S
        </div>
        <div className="nav-links">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-layer={l.layer}
              className={active === l.id ? 'active' : ''}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
