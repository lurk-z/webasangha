import { useState } from 'react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { contactChannels, faqs, officeInfo } from '../data/siteContent'
import useDocumentTitle from '../hooks/useDocumentTitle'

function ContactPage() {
  useDocumentTitle('ติดต่อเรา')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <div className="page">
      <PageHero
        eyebrow="Private Appointment"
        title="นัดชมทรัพย์ ปรึกษาการลงทุน หรือให้เราช่วย shortlist ให้ได้"
        description="ส่ง brief คร่าว ๆ มาได้เลย ทั้งช่วงงบประมาณ ทำเลที่สนใจ และเป้าหมายการซื้อ ทีมจะติดต่อกลับเพื่อจัดตัวเลือกให้เหมาะที่สุด"
        aside={
          <div className="panel">
            <h3>ช่องทางติดต่อ</h3>
            <div className="contact-links">
              {contactChannels.map((channel) => (
                <a key={channel.label} href={channel.href} target="_blank" rel="noreferrer">
                  <span>{channel.label}</span>
                  <strong>{channel.value}</strong>
                </a>
              ))}
            </div>
          </div>
        }
      />

      <section className="content-section contact-layout">
        <div className="stacked-panels">
          <div className="panel">
            <SectionHeading
              eyebrow="Office"
              title="เข้ามาพูดคุยที่สำนักงาน"
              description="เหมาะกับการวางแผนซื้อหลายยูนิต เปรียบเทียบพอร์ต และดูเอกสารโครงการแบบเต็ม"
            />
            <div className="info-list">
              {officeInfo.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>

          <div className="panel">
            <SectionHeading eyebrow="FAQ" title="คำถามที่เจอบ่อย" />
            <div className="faq-list">
              {faqs.map((faq) => (
                <div key={faq.question} className="faq-item">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel contact-form-panel">
          <SectionHeading
            eyebrow="Brief Form"
            title="ส่งรายละเอียดเบื้องต้น"
            description="กรอกสั้น ๆ เพื่อให้ทีมจัด shortlist ได้ตรงกว่าการเริ่มจากศูนย์"
          />
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              ชื่อ
              <input type="text" name="name" placeholder="ชื่อผู้ติดต่อ" required />
            </label>
            <label>
              อีเมลหรือเบอร์โทร
              <input
                type="text"
                name="contact"
                placeholder="example@email.com หรือ 08x-xxx-xxxx"
                required
              />
            </label>
            <label>
              เป้าหมาย
              <select name="goal" defaultValue="ซื้ออยู่เอง">
                <option>ซื้ออยู่เอง</option>
                <option>ลงทุนปล่อยเช่า</option>
                <option>ดูโครงการใหม่</option>
                <option>ยังไม่แน่ใจ อยากปรึกษา</option>
              </select>
            </label>
            <label>
              รายละเอียดเพิ่มเติม
              <textarea
                name="message"
                rows="6"
                placeholder="เช่น งบประมาณ 8-15 ล้านบาท สนใจโซนอารีย์หรือสุขุมวิท ต้องการย้ายเข้าใน 6 เดือน"
              />
            </label>
            <button type="submit" className="primary-button">
              ส่งข้อมูลให้ทีมงาน
            </button>
            {submitted ? (
              <p className="form-success">เราได้รับ brief ของคุณแล้ว และจะติดต่อกลับโดยเร็ว</p>
            ) : null}
          </form>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
