export const navItems = [
  { to: '/', label: 'หน้าแรก' },
  { to: '/listings', label: 'ทรัพย์แนะนำ' },
  { to: '/projects', label: 'โครงการใหม่' },
  { to: '/advisors', label: 'ที่ปรึกษา' },
  { to: '/contact', label: 'ติดต่อเรา' },
]

export const siteStats = [
  { value: '128+', label: 'ยูนิตพร้อมนัดชมจริง' },
  { value: '14', label: 'ทำเลเด่นทั่วกรุงเทพฯ' },
  { value: '96%', label: 'อัตราปิดดีลจากการคัดกรองลูกค้า' },
  { value: '7.8%', label: 'ผลตอบแทนเช่าเฉลี่ยของพอร์ตแนะนำ' },
]

export const services = [
  {
    title: 'ซื้ออยู่เองแบบเห็นภาพจริง',
    description:
      'เปรียบเทียบแปลน แสง ทิศ และค่าใช้จ่ายระยะยาว เพื่อให้เลือกบ้านหรือคอนโดที่เหมาะกับวิธีใช้ชีวิตจริง',
  },
  {
    title: 'ลงทุนปล่อยเช่าอย่างเป็นระบบ',
    description:
      'คัดยูนิตที่มี demand ชัด วิเคราะห์ yield, cash flow และ tenant profile ก่อนตัดสินใจซื้อ',
  },
  {
    title: 'จับคู่โครงการใหม่กับ profile ลูกค้า',
    description:
      'คัด phase, position ยูนิต และช่วงราคาให้สอดคล้องกับเป้าหมายการถือครองและ exit plan',
  },
]

export const featuredProperties = [
  {
    name: 'The River Panorama Residence',
    type: 'Duplex Condo',
    status: 'Featured',
    location: 'เจริญนคร, กรุงเทพฯ',
    price: '18.9 ล้านบาท',
    bedrooms: 2,
    bathrooms: 3,
    area: '148 ตร.ม.',
    summary:
      'ดูวิวแม่น้ำเจ้าพระยาเต็มกระจกสองชั้น พร้อม private lift lobby และระยะเดินถึง ICONSIAM',
    tags: ['วิวแม่น้ำ', 'พร้อมโอน', 'ใกล้รถไฟฟ้า'],
    alt: 'ห้องนั่งเล่นคอนโดหรูวิวแม่น้ำพร้อมกระจกสูง',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Sukhumvit Courtyard House',
    type: 'Private Pool Villa',
    status: 'Private Tour',
    location: 'พร้อมพงษ์, กรุงเทพฯ',
    price: '42 ล้านบาท',
    bedrooms: 4,
    bathrooms: 5,
    area: '390 ตร.ม.',
    summary:
      'บ้านสามชั้นพร้อม courtyard กลางบ้าน สระว่ายน้ำระบบเกลือ และห้อง family room เชื่อมสวน',
    tags: ['บ้านเดี่ยว', 'Pet Friendly', 'ใกล้โรงเรียนนานาชาติ'],
    alt: 'บ้านสมัยใหม่พร้อมสระว่ายน้ำและพื้นที่สีเขียว',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Silom Loft Signature',
    type: 'City Loft',
    status: 'Hot Deal',
    location: 'สีลม, กรุงเทพฯ',
    price: '12.5 ล้านบาท',
    bedrooms: 1,
    bathrooms: 2,
    area: '92 ตร.ม.',
    summary:
      'ยูนิตเพดานสูง 5.8 เมตร ปรับเป็น live-work ได้จริง เหมาะทั้งอยู่อาศัยและปล่อยเช่าระยะยาว',
    tags: ['ลงทุนเช่า', 'Low Supply', 'CBD'],
    alt: 'ห้องลอฟต์สไตล์เมืองพร้อมครัวและพื้นที่นั่งเล่น',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  },
]

export const listings = [
  ...featuredProperties,
  {
    name: 'Ari Garden Residence',
    type: 'Townhome',
    status: 'New Listing',
    location: 'อารีย์, กรุงเทพฯ',
    price: '24 ล้านบาท',
    bedrooms: 3,
    bathrooms: 4,
    area: '275 ตร.ม.',
    summary:
      'ทาวน์โฮมดีไซน์อบอุ่นพร้อม roof terrace, workstation และสวนแนวตั้ง เหมาะกับครอบครัวเมือง',
    tags: ['Home Office', 'Cafe District', 'เดินถึง BTS'],
    alt: 'ทาวน์โฮมสมัยใหม่พร้อมระเบียงและสวนเล็ก',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Ladprao Urban Nest',
    type: 'Low-rise Condo',
    status: 'Ready to Move',
    location: 'ลาดพร้าว, กรุงเทพฯ',
    price: '6.8 ล้านบาท',
    bedrooms: 2,
    bathrooms: 2,
    area: '64 ตร.ม.',
    summary:
      'คอนโด low-rise สำหรับคนเริ่มต้นลงทุนหรือซื้ออยู่เอง มี co-working lounge และ shuttle ไป MRT',
    tags: ['ราคาจับต้องได้', 'Yield ดี', 'Low-rise'],
    alt: 'คอนโดโลว์ไรส์ภายในตกแต่งเรียบหรูโทนไม้',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Ekkamai Crest Penthouse',
    type: 'Penthouse',
    status: 'Exclusive',
    location: 'เอกมัย, กรุงเทพฯ',
    price: '55 ล้านบาท',
    bedrooms: 4,
    bathrooms: 5,
    area: '420 ตร.ม.',
    summary:
      'เพนต์เฮาส์ full-floor พร้อม sky dining, wine room และวิวเมืองแบบ 270 องศา',
    tags: ['Luxury', 'Private Lift', 'High Ceiling'],
    alt: 'เพนต์เฮาส์หรูพร้อมหน้าต่างสูงและวิวเมืองยามค่ำ',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
  },
]

export const districts = [
  {
    name: 'สุขุมวิทชั้นใน',
    description: 'เหมาะกับครอบครัว expat และคนทำงานย่าน CBD ที่ต้องการไลฟ์สไตล์ครบและเดินทางง่าย',
  },
  {
    name: 'สาทร-สีลม',
    description: 'โดดเด่นเรื่องดีมานด์เช่าระดับผู้บริหารและอัตราการดูดซับโครงการใหม่ที่ยังแข็งแรง',
  },
  {
    name: 'อารีย์-พหลโยธิน',
    description: 'ให้สมดุลระหว่างราคาซื้อ พื้นที่ใช้สอย และชุมชนเมืองที่กำลังเติบโตต่อเนื่อง',
  },
]

export const projects = [
  {
    name: 'Riverside Atelier 39',
    stage: 'Presale Q3/2026',
    timeline: 'ก่อสร้างเริ่ม กันยายน 2026',
    location: 'พระราม 3',
    startingPrice: 'เริ่ม 8.2 ล้านบาท',
    roi: '6.9% ต่อปี',
    summary:
      'โครงการ mixed-use ริมน้ำ เน้นยูนิตขนาดกลางสำหรับ owner-occupier และนักลงทุนระยะยาว',
    highlights: ['Sky wellness', 'Riverside deck', 'Flexible layout'],
    alt: 'ภาพโครงการคอนโดใหม่ริมแม่น้ำพร้อมสถาปัตยกรรมสมัยใหม่',
    image:
      'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Noble Lane Kaset District',
    stage: 'Soft Launch',
    timeline: 'โอนเฟสแรก มีนาคม 2027',
    location: 'เกษตร-นวมินทร์',
    startingPrice: 'เริ่ม 13.5 ล้านบาท',
    roi: '5.8% ต่อปี',
    summary:
      'บ้านซีรีส์ใหม่เน้น private community สำหรับครอบครัวที่ต้องการพื้นที่ใช้สอยและการเดินทางสู่เมือง',
    highlights: ['Clubhouse', 'Family lounge', 'EV ready'],
    alt: 'หมู่บ้านจัดสรรใหม่พร้อมถนนภายในและสวนกลางโครงการ',
    image:
      'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Ari Quarter Signature',
    stage: 'Construction 48%',
    timeline: 'คาดโอน ธันวาคม 2026',
    location: 'อารีย์',
    startingPrice: 'เริ่ม 9.9 ล้านบาท',
    roi: '7.2% ต่อปี',
    summary:
      'คอนโด boutique ที่วาง positioning ชัดสำหรับคนรุ่นใหม่และกลุ่มเช่ามืออาชีพ',
    highlights: ['Low supply', 'Pet garden', 'Co-working floor'],
    alt: 'อาคารคอนโดบูทีคสมัยใหม่ในย่านเมือง',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  },
]

export const projectRoadmap = [
  {
    phase: 'Research',
    title: 'คัดดีลตั้งแต่ก่อนเปิดขาย',
    description:
      'วิเคราะห์ developer, product mix, ราคาเฉลี่ยต่อ ตร.ม. และคู่แข่งในรัศมีเดียวกันก่อน shortlist',
  },
  {
    phase: 'Launch',
    title: 'จับคู่ยูนิตตามเป้าหมายถือครอง',
    description:
      'คัดทิศ ห้อง มุม และ phase ที่เหมาะกับทั้งการอยู่เองและการลงทุน รวมถึงคำนวณต้นทุนจองจริง',
  },
  {
    phase: 'Exit',
    title: 'วางแผนโอน ปล่อยเช่า หรือขายต่อ',
    description:
      'เตรียมแผนเฟอร์นิเจอร์ แพ็กเกจปล่อยเช่า และจังหวะขายทำกำไรให้พร้อมตั้งแต่วันซื้อ',
  },
]

export const advisors = [
  {
    name: 'Nicha V.',
    role: 'Luxury Residential Advisor',
    focus: 'สุขุมวิทตอนกลาง, บ้านเดี่ยวระดับบน',
    deals: 'มูลค่าดีลสะสม 1,240 ลบ.',
    language: 'TH / EN',
    alt: 'ที่ปรึกษาอสังหาหญิงในชุดสูท',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Krit T.',
    role: 'Investment Property Strategist',
    focus: 'คอนโดปล่อยเช่า, พอร์ตผลตอบแทน',
    deals: 'Average yield ลูกค้า 7.1%',
    language: 'TH / EN / CN',
    alt: 'ที่ปรึกษาอสังหาชายในชุดทางการ',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Mali S.',
    role: 'Project Sales Consultant',
    focus: 'โครงการเปิดใหม่, โซนพระราม 9 - อารีย์',
    deals: 'Presale bookings 320+ ยูนิต',
    language: 'TH / EN',
    alt: 'ที่ปรึกษาโครงการหญิงกำลังยิ้ม',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Than K.',
    role: 'After-sales & Leasing Manager',
    focus: 'ตกแต่งพร้อมปล่อยเช่า, tenant screening',
    deals: 'Occupancy rate 94%',
    language: 'TH / EN',
    alt: 'ผู้จัดการดูแลการปล่อยเช่าในชุดสูท',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
  },
]

export const advisorySteps = [
  'Brief เป้าหมายการอยู่เองหรือลงทุน พร้อมงบประมาณและช่วงเวลาต้องการย้ายเข้า',
  'คัด shortlist 3-5 ตัวเลือกพร้อมข้อดีข้อเสียและต้นทุนจริงของแต่ละรายการ',
  'นัดชมทรัพย์หรือโครงการ พร้อมสรุปเปรียบเทียบหลังดูสถานที่จริง',
  'ต่อรองราคา ประเมินผลตอบแทน และดูแลกระบวนการจองถึงวันโอน',
]

export const testimonials = [
  {
    quote:
      'ทีมให้ข้อมูลตรงไปตรงมา ไม่พาไปดูห้องที่ไม่ตรงเป้าหมาย ทำให้ตัดสินใจซื้อได้เร็วขึ้นมาก',
    author: 'เจ้าของกิจการ, ผู้ซื้อบ้านโซนพร้อมพงษ์',
  },
  {
    quote:
      'สิ่งที่ต่างคือเขาคิดเรื่องปล่อยเช่าและค่าใช้จ่ายหลังโอนให้ตั้งแต่วันแรก ไม่ใช่แค่ขายให้จบ',
    author: 'นักลงทุนคอนโด 3 ยูนิต, สาทร-สีลม',
  },
]

export const contactChannels = [
  { label: 'โทรศัพท์', value: '02-123-4567', href: 'tel:021234567' },
  { label: 'อีเมล', value: 'hello@asangha.co', href: 'mailto:hello@asangha.co' },
  { label: 'Line Official', value: '@asangha', href: 'https://line.me' },
]

export const officeInfo = [
  'สำนักงานใหญ่: Sukhumvit House, ซอยสุขุมวิท 39 กรุงเทพฯ',
  'เวลาทำการ: ทุกวัน 09:00 - 19:00 น.',
  'Private appointment และ virtual tour นัดล่วงหน้าได้',
]

export const faqs = [
  {
    question: 'ถ้ายังไม่แน่ใจว่าจะซื้ออยู่เองหรือลงทุน เริ่มอย่างไรดี?',
    answer:
      'เริ่มจากงบประมาณ สภาพคล่อง และระยะเวลาถือครองก่อน ทีมจะช่วยแยก scenario ให้เห็นว่าทางเลือกไหนตอบโจทย์ที่สุด',
  },
  {
    question: 'มีบริการดูแลปล่อยเช่าหลังโอนหรือไม่?',
    answer:
      'มีทั้งแพ็กเกจตกแต่ง, ถ่ายภาพ, ตั้งราคาเช่า, คัด tenant และติดตามสัญญาให้ครบ',
  },
  {
    question: 'สามารถนัดดูหลายทรัพย์ในวันเดียวได้ไหม?',
    answer:
      'ได้ เราจะจัด route และสรุปเปรียบเทียบให้ภายในวันเดียว เพื่อให้ตัดตัวเลือกได้เร็วขึ้น',
  },
]
