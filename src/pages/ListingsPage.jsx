import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PropertyCard from '../components/PropertyCard'
import SectionHeading from '../components/SectionHeading'
import { districts, listings } from '../data/siteContent'
import useDocumentTitle from '../hooks/useDocumentTitle'

function ListingsPage() {
  useDocumentTitle('ทรัพย์แนะนำ')

  return (
    <div className="page">
      <PageHero
        eyebrow="Property Listings"
        title="หน้ารวมทรัพย์ที่มีข้อมูลชัด ราคาเด่น และบริบททำเลครบ"
        description="แต่ละรายการถูกเขียนให้เห็นทั้งภาพการอยู่อาศัยจริง จุดเด่นของย่าน และศักยภาพการลงทุน ไม่ใช่แค่ชื่อกับราคา"
        actions={
          <>
            <Link className="primary-button" to="/contact">
              นัดชมทรัพย์
            </Link>
            <Link className="secondary-button" to="/advisors">
              คุยกับที่ปรึกษา
            </Link>
          </>
        }
        aside={
          <div className="panel">
            <h3>Quick Filters</h3>
            <div className="chip-row">
              <span className="chip">Luxury</span>
              <span className="chip">พร้อมโอน</span>
              <span className="chip">ลงทุนเช่า</span>
              <span className="chip">บ้านเดี่ยว</span>
              <span className="chip">CBD</span>
            </div>
          </div>
        }
      />

      <section className="content-section">
        <div className="property-grid">
          {listings.map((property, index) => (
            <PropertyCard key={property.name} property={property} index={index} />
          ))}
        </div>
      </section>

      <section className="content-section split-section">
        <div className="panel">
          <SectionHeading eyebrow="District Notes" title="ภาพรวมทำเลก่อนนัดดูจริง" />
          <div className="district-list">
            {districts.map((district) => (
              <article key={district.name} className="district-card">
                <h3>{district.name}</h3>
                <p>{district.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel callout-panel">
          <span className="eyebrow">Shortlist Support</span>
          <h2>ยังเลือกไม่ถูกระหว่าง 2-3 โซน</h2>
          <p>
            ส่งงบประมาณ รูปแบบการอยู่อาศัย และ timeline มาให้ทีมได้ เราจะจัด shortlist
            เปรียบเทียบให้พร้อมเหตุผลของแต่ละตัวเลือก
          </p>
          <Link className="primary-button" to="/contact">
            ส่ง brief ตอนนี้
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ListingsPage
