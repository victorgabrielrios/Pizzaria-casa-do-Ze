
// MENU PARA CELULAR

function menuMobile() {
  const navegacao = document.getElementById("navegacao");

  navegacao.classList.toggle("aberto");
}

// ABRIR CARRINHO

function abrirCarrinho() {
  document.getElementById("fundoCarrinho")
    .classList.add("aberto");
}

// FECHAR CARRINHO

function fecharCarrinho() {
  document.getElementById("fundoCarrinho")
    .classList.remove("aberto");
}

// FECHAR CARRINHO AO CLICAR FORA

document.getElementById("fundoCarrinho")
  .addEventListener("click", function(event) {

    if (event.target === this) {
      fecharCarrinho();
    }

  });

// FECHAR MENU APÓS ESCOLHER UMA SEÇÃO

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", function() {

    document.getElementById("navegacao")
      .classList.remove("aberto");

  });

});
