import CaseStudy from "@/components/CaseStudy";
const media = "https://raw.githubusercontent.com/UlichIgor/delivery/main/public/images";
export default function FeastSushiCase() {
  return <CaseStudy number="01" name="Feast Sushi" category="E-commerce / Food delivery" accent="sushi"
    coverImage={`${media}/poster1.webp`} coverAlt="Фірмовий візуал Feast Sushi"
    atmosphereImage="/images/portfolio-delivery.webp" atmosphereAlt="Фонове зображення сторінки про Feast Sushi" atmosphereCaption="Атмосфера та стиль бренду"
    gallery={[
      {src:`${media}/poster2.webp`,alt:"Промоматеріал Feast Sushi",caption:"Візуальна комунікація бренду"},
      {src:`${media}/grand-set-filadelfii.webp`,alt:"Сет ролів Філадельфія",caption:"Апетитна презентація меню"},
      
    ]}
    liveUrl="https://ulichigor.github.io/delivery/#/" repoUrl="https://github.com/UlichIgor/delivery"
    intro="Цифровий досвід для доставки японської кухні Feast Sushi у Чернігові — з виразною айдентикою та простим шляхом від перегляду меню до замовлення."
    challenge="Створити цілісну онлайн-присутність бренду доставки: показати страви апетитно, зробити каталог зрозумілим і прибрати зайві кроки під час оформлення замовлення."
    approach={["Побудова виразної візуальної мови навколо бренду Feast Sushi","Каталог із категоріями суші, ролів, поке, салатів, супів і напоїв","Пошук страв, фільтрація меню та кошик зі збереженням між сесіями","Адаптивний інтерфейс, сторінки доставки, контактів і відгуків","Інтеграція з Supabase для роботи із замовленнями та відгуками"]}
    outcome="Реалізовано SPA на React із каталогом, пошуком, фільтрацією, кошиком та клієнтськими розділами. Проєкт демонструє повний цикл розробки інтерфейсу доставки й інтеграцію з хмарною базою даних."
    next={{href:"/projects/barberia-yaro",name:"BARBERIA · YARO"}}/>;
}
