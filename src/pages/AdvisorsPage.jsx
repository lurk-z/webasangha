import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { advisorySteps, advisors, siteStats, testimonials } from '../data/siteContent'
import useDocumentTitle from '../hooks/useDocumentTitle'

function AdvisorsPage() {
  useDocumentTitle('ที่ปรึกษา')

  return (
    <div className="page">
      <PageHero
        eyebrow="Advisory Team"
        title="ทีมที่ปรึกษาที่คัดทรัพย์ตามเป้าหมาย ไม่ใช่พาไปดูทุกอย่าง"
        description="เราทำงานเหมือน partner ฝั่งผู้ซื้อ ช่วยตัด noise ในตลาด และแปลข้อมูลโครงการหรือทรัพย์ให้ตัดสินใจได้เร็วขึ้น"
        aside={
          <div className="panel">
            <h3>ผลลัพธ์ที่ลูกค้าได้</h3>
            <div className="mini-stats">
              {siteStats.slice(0, 3).map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <section className="content-section">
        <SectionHeading
          eyebrow="Core Team"
          title="ผู้เชี่ยวชาญแต่ละสาย"
          description="แต่ละคนมี focus ต่างกัน ตั้งแต่บ้านหรู คอนโดลงทุน ไปจนถึง after-sales และการปล่อยเช่า"
        />
        <div className="advisor-grid">
          {advisors.map((advisor, index) => (
            <article
              className="advisor-card"
              key={advisor.name}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <img src={advisor.image} alt={advisor.alt} />
              <div className="advisor-card-body">
                <span className="eyebrow">{advisor.role}</span>
                <h3>{advisor.name}</h3>
                <p>{advisor.focus}</p>
                <div className="advisor-meta">
                  <span>{advisor.deals}</span>
                  <span>{advisor.language}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section split-section">
        <div>
          <SectionHeading
            eyebrow="How We Work"
            title="ขั้นตอนการทำงานแบบกระชับและชัดเจน"
            description="ทุกขั้นตอนถูกออกแบบให้ใช้เวลาของลูกค้าอย่างคุ้มที่สุด"
          />
          <div className="step-list">
            {advisorySteps.map((step, index) => (
              <div className="step-item" key={step}>
                <strong>0{index + 1}</strong>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="stacked-panels">
          {testimonials.map((item) => (
            <blockquote className="quote-card" key={item.author}>
              <p>"{item.quote}"</p>
              <footer>{item.author}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AdvisorsPage
