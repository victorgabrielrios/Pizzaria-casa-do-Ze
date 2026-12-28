// Troque pelo número da pizzaria: 55 + DDD + número, só dígitos.
// Vazio = o WhatsApp abre e você escolhe o contato (bom para demonstrar).
const WHATSAPP = "+55 22 99889-8960";

// Sabores e preços de exemplo
const MENU = {
  "Pizzas Salgadas": [
    ["Mussarela", "Molho, mussarela e orégano", 39.9],
    ["Calabresa", "Calabresa, cebola e mussarela", 42.9],
    ["Frango com Catupiry", "Frango desfiado e catupiry", 46.9],
    ["Portuguesa", "Presunto, ovo, cebola e azeitona", 48.9]
  ],
  "Pizzas Doces": [
    ["Brigadeiro", "Chocolate e granulado", 44.9],
    ["Romeu e Julieta", "Mussarela e goiabada", 42.9]
  ],
  "Bebidas": [
    ["Refrigerante 2 L", "Gelado", 13],
    ["Suco 1 L", "Natural", 12]
  ]
};

const ITENS = Object.values(MENU).flat();
const pedido = {}; // número do item -> quantidade
const reais = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = s => document.querySelector(s);

document.head.insertAdjacentHTML("beforeend", `<style>
.grupo{color:var(--dourado);margin:28px 0 12px;scroll-margin-top:95px}
.item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid #513029}
.item p{color:#aaa;font-size:13px;margin:4px 0}
.mais{background:var(--vermelho);color:#fff;border:0;border-radius:20px;padding:10px 16px;font-weight:bold;cursor:pointer;white-space:nowrap}
.painel-carrinho{overflow-y:auto}
.total{font-size:20px;margin:20px 0}
.categoria{cursor:pointer}
</style>`);

// CARDÁPIO
let n = 0;
$("#pizzas .subtitulo").textContent = "Cardápio de demonstração, com preços de exemplo.";
$("#pizzas .aviso").outerHTML = Object.entries(MENU).map(([grupo, lista], g) =>
  `<h3 class="grupo" id="grupo${g}">${grupo}</h3>` +
  lista.map(([nome, desc, preco]) => `
    <div class="item">
      <div><strong>${nome}</strong><p>${desc}</p>${reais(preco)}</div>
      <button class="mais" onclick="mudar(${n++}, 1)">Adicionar</button>
    </div>`).join("")
).join("");

document.querySelectorAll(".categoria").forEach((c, g) =>
  c.addEventListener("click", () => $("#grupo" + g).scrollIntoView()));

// CARRINHO
const caixa = $(".vazio");

function mudar(i, q) {
  pedido[i] = (pedido[i] || 0) + q;
  if (pedido[i] <= 0) delete pedido[i];
  desenhar();
}

function total() {
  return Object.entries(pedido).reduce((s, [i, q]) => s + ITENS[i][2] * q, 0);
}

function desenhar() {
  const lista = Object.entries(pedido);
  $("#quantidade").textContent = lista.reduce((s, [, q]) => s + q, 0);
  if (!lista.length) {
    caixa.innerHTML = "<span>🍕</span><h3>Seu carrinho está vazio!</h3><p>Adicione itens do cardápio.</p>";
    return;
  }
  caixa.innerHTML = lista.map(([i, q]) => `
    <div class="item">
      <div>${q}x ${ITENS[i][0]}<p>${reais(ITENS[i][2] * q)}</p></div>
      <div>
        <button class="mais" onclick="mudar(${i}, -1)" aria-label="Tirar um">−</button>
        <button class="mais" onclick="mudar(${i}, 1)" aria-label="Colocar mais um">+</button>
      </div>
    </div>`).join("") +
    `<p class="total">Total: ${reais(total())}</p>
     <button class="whatsapp" onclick="enviarPedido()">Pedir pelo WhatsApp</button>`;
}

function enviarPedido() {
  const linhas = Object.entries(pedido).map(([i, q]) => `${q}x ${ITENS[i][0]}`);
  const texto = `Olá! Quero fazer um pedido:\n${linhas.join("\n")}\nTotal: ${reais(total())}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
}

// BOTÃO DA SEÇÃO DE CONTATO
$("#contato p").textContent = "Monte seu pedido e envie pelo WhatsApp.";
const botao = $("#contato .whatsapp");
botao.textContent = "Ver meu pedido";
botao.onclick = abrirCarrinho;

// MENU E CARRINHO
function menuMobile() { $("#navegacao").classList.toggle("aberto"); }
function abrirCarrinho() { $("#fundoCarrinho").classList.add("aberto"); }
function fecharCarrinho() { $("#fundoCarrinho").classList.remove("aberto"); }

$("#fundoCarrinho").addEventListener("click", function (e) {
  if (e.target === this) fecharCarrinho();
});

document.querySelectorAll("nav a").forEach(link =>
  link.addEventListener("click", () => $("#navegacao").classList.remove("aberto")));

desenhar();
