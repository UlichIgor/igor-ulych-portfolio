import CaseStudy from "@/components/CaseStudy";
const media = "https://raw.githubusercontent.com/UlichIgor/kitchen-shop/main/public/img";
export default function KitchenShopCase() {
  return <CaseStudy number="03" name="Kitchen Shop" category="E-commerce / Smart home" accent="kitchen"
    coverImage={`${media}/hero-bg.jpg`} coverAlt="Візуал інтернет-магазину Kitchen Shop"
    gallery={[
      {src:`${media}/arched-window-terrace.webp`,alt:"Арочне вікно в інтер'єрі приватного будинку",caption:"Візуальна подача товарів для дому"},
      {src:`${media}/Steko%204S%20metal-plastic%20window%2C%20800%C3%971000%20mm.jpg`,alt:"Металопластикове вікно Steko 4S",caption:"Приклад картки товару"},
      {src:`${media}/Comfort%20entrance%20door%2C%20dark%20walnut%2C%20decorative%20glass%2C%20860%E2%80%93960%C3%972050%20mm.png`,alt:"Вхідні двері Комфорт у кольорі темний горіх",caption:"Каталог дверей та варіантів оздоблення"}
    ]}
    liveUrl="https://ulichigor.github.io/kitchen-shop/" repoUrl="https://github.com/UlichIgor/kitchen-shop"
    intro="Інтернет-магазин із фокусом на товари для дому та сучасні рішення smart home, де структурований каталог допомагає знаходити потрібні категорії й порівнювати характеристики."
    challenge="Організувати різні товарні категорії в єдину систему, зробити характеристики й пропозиції зрозумілими та підготувати основу для подальшого розвитку онлайн-торгівлі."
    approach={["Каталог із логічними категоріями товарів для дому","Картки товарів із цінами, характеристиками та фотографіями","Акційні пропозиції й навігація між категоріями","Окремий візуальний напрям для розділу розумного дому","Адаптивний інтерфейс на React і Vite"]}
    outcome="Створено адаптивний демонстраційний магазин на React і Vite. Поточна версія показує структуру каталогу та клієнтський інтерфейс; реальне серверне приймання замовлень ще потребує підключення backend або CRM."
    next={{href:"/projects/feast-sushi",name:"Feast Sushi"}}/>;
}
