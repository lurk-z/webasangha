import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'

function NotFoundPage() {
  useDocumentTitle('ไม่พบหน้า')

  return (
    <section className="page not-found">
      <span className="eyebrow">404</span>
      <h1>ไม่พบหน้าที่คุณต้องการ</h1>
      <p className="page-intro">ลิงก์อาจถูกย้ายหรือพิมพ์เส้นทางผิด ลองกลับไปยังหน้าหลักของเว็บไซต์</p>
      <Link className="primary-button" to="/">
        กลับสู่หน้าแรก
      </Link>
    </section>
  )
}

export default NotFoundPage
