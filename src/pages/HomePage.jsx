import { Link } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import SectionHeading from '../components/SectionHeading'
import { districts, featuredProperties, services, siteStats } from '../data/siteContent'
import useDocumentTitle from '../hooks/useDocumentTitle'

function HomePage() {
  useDocumentTitle('หน้าแรก')

  return (
    <div className="page">
      <section className="hero-home">
        <div className="hero-copy">
          <span className="eyebrow">Bangkok Curated Real Estate</span>
          <h1>เว็บอสังหาที่พาคุณจากการดูประกาศ ไปสู่การตัดสินใจที่แม่นขึ้น</h1>
          <p className="page-intro">
            ASANGHA คัดทรัพย์ บ้าน และโครงการใหม่ด้วยมุมมองทั้งการอยู่อาศัยและการลงทุน
            เพื่อให้ทุกหน้าที่คุณเปิดมีข้อมูลของตัวเองครบ ไม่ใช่แค่หน้าเลื่อนลงส่วนเดิม
          </p>
          <div className="page-hero-actions">
            <Link className="primary-button" to="/listings">
              ดูทรัพย์แนะนำ
            </Link>
            <Link className="secondary-button" to="/projects">
              สำรวจโครงการใหม่
            </Link>
          </div>
          <div className="stats-grid">
            {siteStats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card visual-card-main">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="บ้านหรูสมัยใหม่พร้อมสวนและสระน้ำ"
            />
            <div className="visual-caption">
              <span>Selected home of the week</span>
              <strong>Private residence พร้อมพงษ์</strong>
            </div>
          </div>
          <div className="visual-card visual-card-side">
            <img
              src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=900&q=80"
              alt="ห้องรับแขกคอนโดหรูตกแต่งโทนอบอุ่น"
            />
            <div className="visual-mini">
              <strong>Interior focus</strong>
              <span>ดีไซน์ที่ปล่อยเช่าได้ง่ายขึ้น</span>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          eyebrow="Featured Collection"
          title="ทรัพย์ที่คัดมาแล้วสำหรับเดือนนี้"
          description="ทั้งสามรายการนี้มี positioning ชัด ทั้งสำหรับอยู่อาศัยเองและต่อยอดเป็นสินทรัพย์"
        />
        <div className="property-grid">
          {featuredProperties.map((property, index) => (
            <PropertyCard key={property.name} property={property} index={index} />
          ))}
        </div>
      </section>

      <section className="content-section split-section">
        <div>
          <SectionHeading
            eyebrow="Services"
            title="บริการที่ออกแบบจากโจทย์ของผู้ซื้อจริง"
            description="เราตีโจทย์ก่อนคัดทรัพย์เสมอ เพื่อไม่ให้เสียเวลาไปกับตัวเลือกที่ไม่เหมาะ"
          />
          <div className="service-list">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span>0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel">
          <SectionHeading
            eyebrow="Prime Districts"
            title="โซนเด่นที่เราติดตามอย่างใกล้ชิด"
          />
          <div className="district-list">
            {districts.map((district) => (
              <article key={district.name} className="district-card">
                <h3>{district.name}</h3>
                <p>{district.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
