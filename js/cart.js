//## ADD TO CART
document.querySelector(".lancheInfo--addButton").addEventListener("click", () => {
  let identifier = lanches[modalKey].id;

  // pega os extras selecionados
  let selecionados = [];
  document.querySelectorAll(".extra-item input:checked").forEach((chk) => {
    selecionados.push({
      nome: chk.getAttribute("data-nome"),
      valor: parseFloat(chk.getAttribute("data-valor")),
    });
  });

  let keyItem = cart.findIndex(
    (item) =>
      item.id == identifier &&
      JSON.stringify(item.extras) === JSON.stringify(selecionados)
  );

  if (keyItem > -1) {
    cart[keyItem].qtd += modalQt;
  } else {
    cart.push({
      id: lanches[modalKey].id,
      price: lanches[modalKey].price[0],
      qtd: modalQt,
      extras: selecionados,
    });
  }

  document.querySelector(".fa-cart-shopping").classList.add("pulse");
  updateCart();
  closeModal();

  // === abre carrinho do lado direito após fechar modal ===
  setTimeout(() => {
    document.querySelector("aside").classList.add("show");
  }, 220);
});

const saveCart = () => {
  localStorage.setItem("lanche_cart", JSON.stringify(cart));
};

// Abrir carrinho manualmente
document.querySelector(".menu-openner").addEventListener("click", () => {
  document.querySelector("aside").classList.add("show");
});

// Fechar carrinho
document.querySelector(".menu-closer").addEventListener("click", () => {
  document.querySelector("aside").classList.remove("show");
});

// ===================== ENTREGA OU RETIRADA ===================== //
let tipoEntrega = "retirada"; // padrão retirada
let valorFrete = 4.0; // valor fixo do frete

// alterna exibição dos campos de endereço
document.querySelectorAll('input[name="tipoEntrega"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    tipoEntrega = e.target.value;

    const enderecoFields = document.querySelector(".endereco-fields");
    if (tipoEntrega === "entrega") {
      enderecoFields.style.display = "flex";
    } else {
      enderecoFields.style.display = "none";
    }

    updateCart();
  });
});

function updateCart() {
  const totalItens = cart.reduce((acc, it) => acc + (it.qtd || 0), 0);
  document.querySelector(".menu-openner span").innerHTML = totalItens;

  if (cart.length > 0) {
    document.querySelector("aside").classList.add("show");
    document.querySelector(".cart").innerHTML = "";

    let subtotal = 0;

    for (let c of cart) {
      let lancheItem = lanches.find((item) => item.id == c.id);

      let extrasTotal = c.extras
        ? c.extras.reduce((acc, e) => acc + e.valor, 0)
        : 0;

      subtotal += (c.price + extrasTotal) * c.qtd;

      let cartItem = document
        .querySelector(".models .cart--item")
        .cloneNode(true);

      cartItem.querySelector("img").src = lancheItem.img;
      cartItem.querySelector(".cart--item-nome").innerHTML = lancheItem.name;
      cartItem.querySelector(".cart--item--qt").innerHTML = c.qtd;

      // mostrar extras escolhidos
      if (c.extras && c.extras.length > 0) {
        let extrasList = document.createElement("div");
        extrasList.classList.add("cart--item-extras");
        extrasList.innerHTML = c.extras
          .map(
            (e) =>
              `• ${e.nome} (+${e.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })})`
          )
          .join("<br>");
        cartItem.append(extrasList);
      }

      cartItem
        .querySelector(".cart--item-qtmenos")
        .addEventListener("click", () => {
          let itemIndex = cart.findIndex(
            (item) =>
              item.id === c.id &&
              JSON.stringify(item.extras) === JSON.stringify(c.extras)
          );
          if (cart[itemIndex].qtd > 1) {
            cart[itemIndex].qtd--;
          } else {
            cart.splice(itemIndex, 1);
          }
          updateCart();
        });

      cartItem
        .querySelector(".cart--item-qtmais")
        .addEventListener("click", () => {
          let itemIndex = cart.findIndex(
            (item) =>
              item.id === c.id &&
              JSON.stringify(item.extras) === JSON.stringify(c.extras)
          );
          cart[itemIndex].qtd++;
          updateCart();
        });

      document.querySelector(".cart").append(cartItem);
    }

    let entrega = tipoEntrega === "entrega" ? valorFrete : 0;
    let total = subtotal + entrega;

    document.querySelector(".lanchesValor span:last-child").innerHTML =
      subtotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    document.querySelector(".entrega span:last-child").innerHTML =
      entrega.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    document.querySelector(".total span:last-child").innerHTML =
      total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });

    saveCart();
  } else {
    localStorage.removeItem("lanche_cart");
    document.querySelector("aside").classList.remove("show");
    document.querySelector(".fa-cart-shopping").classList.remove("pulse");
  }
}

// Finalizar compra -> abre WhatsApp
document.querySelector(".cart--finalizar").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  let nome = document.querySelector("#nomeCliente").value.trim();
  if (nome === "") {
    alert("Por favor, informe seu nome.");
    return;
  }

  if (tipoEntrega === "entrega") {
    let endereco = document.querySelector("#enderecoCliente").value.trim();
    if (endereco === "") {
      alert("Por favor, preencha o endereço para entrega.");
      return;
    }
  }

  let subtotal = 0;
  let linhas = cart.map((c, idx) => {
    const l = lanches.find((x) => x.id === c.id);
    let extrasTotal = c.extras
      ? c.extras.reduce((acc, e) => acc + e.valor, 0)
      : 0;
    const linhaTotal = (c.price + extrasTotal) * c.qtd;
    subtotal += linhaTotal;

    return `${idx + 1}. ${l.name}  x${c.qtd}  - ${linhaTotal.toLocaleString(
      "pt-BR",
      { style: "currency", currency: "BRL" }
    )}${
      c.extras && c.extras.length
        ? "\n   Extras: " + c.extras.map((e) => e.nome).join(", ")
        : ""
    }`;
  });

  let entrega = tipoEntrega === "entrega" ? valorFrete : 0;
  let total = subtotal + entrega;

  let pedidoTexto = `*Novo pedido via site*\n\n${linhas.join("\n")}\n\n${
    tipoEntrega === "entrega"
      ? `📦 *Entrega:* ${entrega.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}`
      : "🏪 *Retirada no local*"
  }\n*Total:* ${total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })}`;

  pedidoTexto += `\n\n👤 Cliente: ${nome}`;
  if (tipoEntrega === "entrega") {
    let endereco = document.querySelector("#enderecoCliente").value.trim();
    pedidoTexto += `\n📍 Endereço: ${endereco}`;
  }

  document.querySelector(".loader-content").classList.add("display");

  setTimeout(() => {
    document.querySelector(".loader-content").classList.remove("display");

    document.querySelector(".success.lancheWindowArea").style.opacity = 0;
    document.querySelector(".success.lancheWindowArea").style.display = "flex";
    setTimeout(() => {
      document.querySelector(".success.lancheWindowArea").style.opacity = 1;
    }, 200);

    setTimeout(() => {
      document.querySelector(".success.lancheWindowArea").style.opacity = 0;
      setTimeout(() => {
        document.querySelector(".success.lancheWindowArea").style.display =
          "none";
        const numero = "5518997048001"; // seu número de WhatsApp
        const url = `https://wa.me/${numero}?text=${encodeURIComponent(
          pedidoTexto
        )}`;
        window.location.href = url;

        cart = [];
        localStorage.removeItem("lanche_cart");
        updateCart();
      }, 200);
    }, 1200);
  }, 900);
});

// abrir/fechar lista de acréscimos
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("lancheInfo--extrasBtn")) {
    document
      .querySelector(".lancheInfo--extrasBox")
      .classList.toggle("hidden");
  }
});
// Mostrar ou esconder campos de endereço conforme a escolha
document.querySelectorAll('input[name="tipoEntrega"]').forEach(input => {
  input.addEventListener('change', () => {
    const dadosEntrega = document.querySelector('.cart--dadosEntrega');
    if (document.querySelector('input[name="tipoEntrega"]:checked').value === "entrega") {
      dadosEntrega.classList.remove("hidden");
    } else {
      dadosEntrega.classList.add("hidden");
    }
  });
});
