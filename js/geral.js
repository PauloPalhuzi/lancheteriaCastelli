
let cart = [];
let modalQt = 1;
let modalKey = 0;

let lanches = [
  { id: 1,  name: "HOT DOG TRADICIONAL", img: "images/111.webp",   price: [14.00], description: "Pão macio, salsicha, molho especial, batata palha e maionese."},
  { id: 2,  name: "HOT DOG DUPLO",       img: "images/duplo.jpeg", price: [15.00], description: "Pão de dog, batata, alface, duas salsichas, tomate, ketchup, mostarda e maionese."},
  { id: 13, name: "X-BURGUER 110g",      img: "images/art110.jpg",    price: [18.00], description: "Pão de hambúrguer, hambúrguer, presunto, queijo, tomate e maionese."},
  { id: 14, name: "X-SALADA 110g",       img: "images/x-salada.jpeg",     price: [19.00], description: "Pão de hambúrguer, hambúrguer, presunto, queijo, alface, tomate e maionese."},
  { id: 22, name: "X-FRANGO",            img: "images/x-frango.jpeg",     price: [23.00], description: "Pão de hambúrguer, frango, presunto, queijo, tomate e maionese."},
  { id: 29, name: "PAULISTA",      img: "images/paulista.jpeg",     price: [33.00], description: "Pão francês, bife, bacon, queijo e tomate."}
];

// Recupera o carrinho do LocalStorage (se existir)
cart = localStorage.getItem("lanche_cart")
  ? JSON.parse(localStorage.getItem("lanche_cart"))
  : [];

// LISTA OS LANCHES NA TELA
lanches.forEach((item, index) => {
  let lancheItem = document.querySelector(".models .lanche-item").cloneNode(true);
  lancheItem.setAttribute("data-key", index);

  lancheItem.querySelector(".lanche-item--img img").src = item.img;
  lancheItem.querySelector(".lanche-item--price").innerHTML = item.price[0].toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
  lancheItem.querySelector(".lanche-item--name").innerHTML = item.name;
  lancheItem.querySelector(".lanche-item--desc").innerHTML = item.description;

  lancheItem.querySelector("a").addEventListener("click", (e) => {
    e.preventDefault();
    modalQt = 1;
    modalKey = index;

    document.querySelector(".lancheBig img").src = item.img;
    document.querySelector(".lancheInfo h1").innerHTML = item.name;
    document.querySelector(".lancheInfo--desc").innerHTML = item.description;
    document.querySelector(".lancheInfo--actualPrice").innerHTML = item.price[0].toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
    document.querySelector(".lancheInfo--qt").innerHTML = modalQt;

    document.querySelector(".lancheInfo--qtmenos").onclick = () => {
      if (modalQt > 1) { modalQt--; document.querySelector(".lancheInfo--qt").innerHTML = modalQt; }
    };
    document.querySelector(".lancheInfo--qtmais").onclick = () => {
      modalQt++; document.querySelector(".lancheInfo--qt").innerHTML = modalQt;
    };

    document.querySelector(".lancheInfo--cancelButton").onclick = closeModal;
    document.querySelector(".lancheInfo--cancelMobileButton").onclick = closeModal;

    document.querySelector(".lancheWindowArea").style.opacity = 0;
    document.querySelector(".lancheWindowArea").style.display = "flex";
    setTimeout(() => { document.querySelector(".lancheWindowArea").style.opacity = 1; }, 150);
  });

  document.querySelector(".lanche-area").append(lancheItem);
});

updateCart();

function closeModal() {
  document.querySelector(".lancheWindowArea").style.opacity = 0;
  setTimeout(() => { document.querySelector(".lancheWindowArea").style.display = "none"; }, 200);
}
