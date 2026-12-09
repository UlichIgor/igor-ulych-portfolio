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
      intro="Kitchen Shop — онлайн-магазин товарів для дому, ремонту та сучасного побуту. Оновлений досвід поєднує каталог вікон і дверей, техніки та товарів для кухні з окремим напрямом Smart Home і виразною преміальною презентацією."
      challenge="Побудувати зрозумілий цифровий магазин із широким асортиментом: допомогти покупцеві швидко перейти до потрібної категорії, оцінити товар за фото й характеристиками та пройти шлях до оформлення замовлення."
      approach={[
        "Структурований каталог: вхідні й міжкімнатні двері, вікна, побутова техніка та товари для дому",
        "Картки товарів із фотографіями, цінами, характеристиками й варіантами моделей",
        "Акційні пропозиції, знижки та фільтрація товарів за категоріями",
        "Окремий розділ Smart Home із добіркою пристроїв для автоматизації та розумного освітлення",
        "Преміальний широкоформатний банер Smart Home на головній сторінці з адаптивним компонуванням",
        "Картка TP-Link Tapo L530E E27 з оновленим фото та характеристиками розумного освітлення",
        "Кошик і клієнтський сценарій оформлення замовлення",
        "Адаптивний інтерфейс для смартфонів, планшетів і комп’ютерів",
      ]}
      outcome="Створено адаптивний e-commerce інтерфейс на React і Vite з каталогом товарів для дому, акціями, кошиком і напрямом Smart Home. Оновлено преміальну презентацію головної сторінки та товарну картку розумної LED-лампи TP-Link Tapo L530E E27 із фотографією й характеристиками. Підключення повного циклу замовлень до Supabase та серверної обробки залишається окремим етапом інтеграції."
      next={{ href: "/projects/feast-sushi", name: "Feast Sushi" }}
    />
  );
}
