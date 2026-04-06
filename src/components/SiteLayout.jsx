import { NavLink, Outlet } from 'react-router-dom'
import { navItems } from '../data/siteContent'

function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-row">
          <NavLink to="/" className="brand" end>
            <span className="brand-mark" aria-hidden="true">
              AS
            </span>
            <span>
              <strong>ASANGHA</strong>
              <small>Prime Living & Investment</small>
            </span>
          </NavLink>
          <nav className="site-nav" aria-label="เมนูหลัก">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`.trim()
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="site-main">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="footer-kicker">Bangkok Real Estate Curated Studio</p>
            <h3>คัดดีลที่อยู่อาศัยและการลงทุนให้เห็นภาพก่อนตัดสินใจ</h3>
          </div>
          <div className="footer-meta">
            <a href="tel:021234567">02-123-4567</a>
            <a href="mailto:hello@asangha.co">hello@asangha.co</a>
            <span>สุขุมวิท 39, กรุงเทพมหานคร</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default SiteLayout
