import CaseStudy from "@/components/CaseStudy";
const media = "https://raw.githubusercontent.com/UlichIgor/BARBERIA/main/public/images";
export default function BarberiaYaroCase() {
  return <CaseStudy number="02" name="BARBERIA · YARO" category="Brand identity / Booking" accent="barber"
    coverImage={`${media}/barber-hero.jpg`} coverAlt="Головний візуал сайту BARBERIA YARO"
    gallery={[
      {src:`${media}/portfolio/work-1.jpeg`,alt:"Робота майстра YARO — стрижка",caption:"Робота майстра / 01"},
      {src:`${media}/portfolio/work-2.jpeg`,alt:"Робота майстра YARO — деталі зачіски",caption:"Робота майстра / 02"},
      {src:`${media}/portfolio/work-3.jpeg`,alt:"Робота майстра YARO — чоловіча стрижка",caption:"Робота майстра / 03"},
      {src:`${media}/portfolio/work-4.jpeg`,alt:"Робота майстра YARO — фінальний образ",caption:"Робота майстра / 04"}
    ]}
    liveUrl="https://ulichigor.github.io/BARBERIA/" repoUrl="https://github.com/UlichIgor/BARBERIA"
    intro="Преміальний цифровий образ барбершопу YARO, який передає характер майстра та робить запис на послугу простим і зрозумілим."
    challenge="Поєднати естетику сучасного барбершопу з практичним інструментом для клієнта: представити майстра, послуги, роботи та відгуки в одному послідовному досвіді."
    approach={["Темна преміальна візуальна система з виразною типографікою","Окремі розділи для послуг, майстра та портфоліо робіт","Онлайн-запис із вибором послуги, дати й доступного часу","Адміністративна панель для керування записами, послугами, фото та відгуками","Supabase Auth, PostgreSQL, RLS і Storage для серверної частини"]}
    outcome="Створено адаптивний сайт барбершопу з галереєю робіт, формою запису та адміністративною панеллю. Проєкт поєднує презентацію бренду з інструментами щоденної роботи майстра."
    next={{href:"/projects/kitchen-shop",name:"Kitchen Shop"}}/>;
}
