import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { projectRoadmap, projects } from '../data/siteContent'
import useDocumentTitle from '../hooks/useDocumentTitle'

function ProjectsPage() {
  useDocumentTitle('โครงการใหม่')

  return (
    <div className="page">
      <PageHero
        eyebrow="New Developments"
        title="โครงการใหม่ที่เหมาะทั้งซื้ออยู่เองและจัดพอร์ตระยะกลาง"
        description="หน้านี้สรุปข้อมูลโครงการแยกจากหน้าทรัพย์พร้อมอยู่ โดยโฟกัสที่ timeline การก่อสร้าง จุดขาย และกลยุทธ์เข้าซื้อ"
        actions={
          <Link className="primary-button" to="/contact">
            ขอรับ shortlist โครงการ
          </Link>
        }
        aside={
          <div className="panel">
            <h3>Investment View</h3>
            <p>
              เราประเมินโครงการจาก supply ใหม่, absorption rate, แนวโน้มค่าเช่า
              และโอกาสขายต่อหลังโอน ไม่ใช่ดูแค่โปรโมชั่นเปิดขาย
            </p>
          </div>
        }
      />

      <section className="content-section">
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="content-section split-section">
        <div>
          <SectionHeading
            eyebrow="Roadmap"
            title="วิธีเลือกโครงการใหม่ให้ไม่หลงไปกับแค่ launch price"
            description="เราใช้กรอบคิด 3 ระยะในการคัดสินทรัพย์ใหม่ให้ลูกค้า"
          />
          <div className="service-list">
            {projectRoadmap.map((item) => (
              <article className="service-card" key={item.title}>
                <span>{item.phase}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel callout-panel">
          <span className="eyebrow">Launch Strategy</span>
          <h2>อยากได้โครงการเปิดใหม่แบบไหน</h2>
          <p>
            ถ้าคุณมองหา presale ที่มี upside จริง เราช่วยคัด developer, ตำแหน่งยูนิต
            และแผน exit ที่สอดคล้องกับงบประมาณให้ได้
          </p>
          <Link className="secondary-button" to="/advisors">
            ดูทีมที่ปรึกษา
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
