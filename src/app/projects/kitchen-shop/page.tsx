import CaseStudy from "@/components/CaseStudy";

const media = "https://raw.githubusercontent.com/UlichIgor/kitchen-shop/main/public/img";

export default function KitchenShopCase() {
  return (
    <CaseStudy
      number="03"
      name="Kitchen Shop"
      category="E-commerce / Home & Smart Living"
      accent="kitchen"
      coverImage={`${media}/hero-bg.webp`}
      coverAlt="Головний візуал інтернет-магазину Kitchen Shop"
      gallery={[
        {
          src: `${media}/arched-window-terrace.webp`,
          alt: "Арочне вікно у сучасному приватному будинку",
          caption: "Вікна та рішення для оселі",
        },
        {
          src: `${media}/Comfort%20entrance%20door%2C%20dark%20walnut%2C%20decorative%20glass%2C%20860%E2%80%93960%C3%972050%20mm.png`,
          alt: "Вхідні двері Комфорт у кольорі темний горіх",
          caption: "Каталог вхідних дверей",
        },
        {
          src: `${media}/TP-Link%20Tapo%20L530E%20E27%20Smart%20LED%20Bulb.webp`,
          alt: "Розумна LED-лампа TP-Link Tapo L530E E27",
          caption: "Розумний дім та smart home",
        },
      ]}
      liveUrl="https://ulichigor.github.io/kitchen-shop/"
      repoUrl="https://github.com/UlichIgor/kitchen-shop"
      intro="Kitchen Shop — онлайн-магазин товарів для дому, ремонту та сучасного побуту. В одному каталозі поєднано вікна й двері, техніку, товари для кухні та smart home пристрої."
      challenge="Побудувати зрозумілий цифровий магазин із широким асортиментом: допомогти покупцеві швидко перейти до потрібної категорії, оцінити товар за фото й характеристиками та пройти шлях до оформлення замовлення."
      approach={[
        "Структурований каталог: вхідні й міжкімнатні двері, вікна, побутова техніка та товари для дому",
        "Картки товарів із фотографіями, цінами, характеристиками й варіантами моделей",
        "Акційні пропозиції, знижки та фільтрація товарів за категоріями",
        "Окремий напрям Smart Home з пристроями для автоматизації оселі",
        "Кошик і клієнтський сценарій оформлення замовлення",
        "Адаптивний інтерфейс для смартфонів, планшетів і комп’ютерів",
      ]}
      outcome="Створено адаптивний e-commerce інтерфейс на React і Vite з каталогом різних товарних напрямів, картками товарів, акціями та кошиком. Проєкт розвивається: підключення каталогу й повного циклу замовлень до Supabase та серверної обробки залишається окремим етапом інтеграції."
      next={{ href: "/projects/feast-sushi", name: "Feast Sushi" }}
    />
  );
}
