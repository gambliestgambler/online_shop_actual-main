const products = [
  {
    id: 1,
    name: "Мужские кроссовки Nike Air",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    price: 200,
    finalPrice: 150,
    isHot: true,
    isSale: false,
  },
  {
    id: 2,
    name: "Мужская кожаная куртка",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    price: 350,
    finalPrice: 280,
    isHot: false,
    isSale: true,
  },
  {
    id: 3,
    name: "Мужские джинсы Levi's",
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d",
    price: 120,
    finalPrice: 120,
    isHot: true,
    isSale: false,
  },
  {
    id: 4,
    name: "Мужская футболка поло",
    imageUrl: "https://images.unsplash.com/photo-1581655353564-df123a1eb820",
    price: 80,
    finalPrice: 60,
    isHot: false,
    isSale: true,
  },
  {
    id: 5,
    name: "Мужские часы Casio",
    imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d",
    price: 450,
    finalPrice: 450,
    isHot: true,
    isSale: false,
  },
  {
    id: 6,
    name: "Мужской рюкзак для ноутбука",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    price: 95,
    finalPrice: 75,
    isHot: false,
    isSale: true,
  },
  {
    id: 7,
    name: "Мужские ботинки Timberland",
    imageUrl: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0",
    price: 280,
    finalPrice: 280,
    isHot: true,
    isSale: false,
  },
  {
    id: 8,
    name: "Мужской свитер шерстяной",
    imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27",
    price: 150,
    finalPrice: 120,
    isHot: false,
    isSale: true,
  },
  {
    id: 9,
    name: "Мужской костюм классический",
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35",
    price: 600,
    finalPrice: 600,
    isHot: false,
    isSale: false,
  },
  {
    id: 10,
    name: "Мужские солнцезащитные очки Ray-Ban",
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f",
    price: 180,
    finalPrice: 135,
    isHot: true,
    isSale: true,
  },
  {
    id: 11,
    name: "Мужская спортивная куртка",
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
    price: 220,
    finalPrice: 220,
    isHot: true,
    isSale: false,
  },
  {
    id: 12,
    name: "Мужской кожаный ремень",
    imageUrl: "https://images.unsplash.com/photo-1624222247344-700c2311c00b",
    price: 65,
    finalPrice: 50,
    isHot: false,
    isSale: true,
  },
   {
    id: 13,
    name: "Беспроводные наушники",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    price: 120,
    finalPrice: 95,
    isHot: true,
    isSale: true,
  },
  {
    id: 14,
    name: "Смарт-часы",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    price: 250,
    finalPrice: 250,
    isHot: true,
    isSale: false,
  },
  {
    id: 15,
    name: "Рюкзак для ноутбука",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    price: 80,
    finalPrice: 60,
    isHot: false,
    isSale: true,
  },
  {
    id: 16,
    name: "Солнцезащитные очки",
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f",
    price: 150,
    finalPrice: 150,
    isHot: false,
    isSale: false,
  },
  {
    id: 17,
    name: "Кроссовки",
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    price: 180,
    finalPrice: 140,
    isHot: true,
    isSale: true,
  },
  {
    id: 18,
    name: "Кожаная сумка",
    imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
    price: 200,
    finalPrice: 200,
    isHot: false,
    isSale: false,
  },
  {
    id: 19,
    name: "Портативная колонка",
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    price: 90,
    finalPrice: 70,
    isHot: false,
    isSale: true,
  },
  {
    id: 20,
    name: "Фитнес-браслет",
    imageUrl: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6",
    price: 60,
    finalPrice: 45,
    isHot: true,
    isSale: true,
  },
  {
    id: 21,
    name: "Термокружка",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
    price: 35,
    finalPrice: 35,
    isHot: false,
    isSale: false,
  },
  {
    id: 22,
    name: "Настольная лампа",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    price: 75,
    finalPrice: 55,
    isHot: false,
    isSale: true,
  },
  {
    id: 23,
    name: "Беспроводная клавиатура",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    price: 110,
    finalPrice: 110,
    isHot: false,
    isSale: false,
  },
  {
    id: 24,
    name: "Мужской кожаный ремень",
    imageUrl: "https://images.unsplash.com/photo-1624222247344-700c2311c00b",
    price: 65,
    finalPrice: 50,
    isHot: false,
    isSale: true,
  },
  {
    id: 25,
    name: "Электронная книга",
    imageUrl: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666",
    price: 140,
    finalPrice: 120,
    isHot: true,
    isSale: true,
  },
  {
    id: 26,
    name: "Чехол для телефона",
    imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb",
    price: 25,
    finalPrice: 25,
    isHot: false,
    isSale: false,
  },
  {
    id: 27,
    name: "Павербанк 20000mAh",
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5",
    price: 85,
    finalPrice: 65,
    isHot: true,
    isSale: true,
  },
];

function setCards() {
  //1) ищем контейнер для карточек
  const container = document.querySelector(".products .container");
  //2) очищаем его
  container.innerHTML = "";

  //3) перебираем все карточки
  products.forEach((card) => {
    container.innerHTML += `
    <div class="products-card">
         ${
           card.isSale
             ? `
            <div class="sale">
              <h4>sale</h4>
            </div>
            `
             : ""
         }

            ${
              card.isHot
                ? `
              <div class="hot">
              <h4>hot</h4>
              </div>
              `
                : ``
            }

            <div class="img-box">
              <img src="${card.imageUrl}" alt="">
            </div>
            <div class="title">
              <h3>Sweatshirt</h3>
              ${
                card.isSale
                  ? `
              <h4>$${card.finalPrice} - <span class="last-word">$${card.price}</span></h4>
               `
                  : `
               <h4>$${card.finalPrice}</h4>
               `
              }
            </div>
          </div>
    `;
  });
}

setCards();
//функция - набор действий в несколько действий 
