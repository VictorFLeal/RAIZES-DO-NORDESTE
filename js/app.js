/* ===================================
   app.js
=================================== */

let carrinho = [];
let categoriaAtual = "Pratos";

/* ===================================
   INIT
=================================== */

document.addEventListener("DOMContentLoaded", () => {

renderHome();

renderCardapio();

configurarNavegacao();

configurarCategorias();

configurarPagamento();

carregarPerfil();

atualizarTelaPerfil();

document.addEventListener("click", (e) => {

if(e.target.classList.contains("add-btn")){

const id =
Number(
e.target.dataset.id
);

const produto =
produtos.find(
p => p.id === id
);

if(!produto) return;

carrinho.push(produto);

renderCarrinho();

mostrarToast(
`${produto.nome} adicionado`
);

}

});

});

/* ===================================
   NAVEGAÇÃO
=================================== */

function configurarNavegacao(){

const buttons = document.querySelectorAll(
"[data-screen]"
);

buttons.forEach(btn => {

btn.addEventListener("click", () => {

showScreen(
btn.dataset.screen
);

});

});

const targets = document.querySelectorAll(
"[data-screen-target]"
);

targets.forEach(btn => {

btn.addEventListener("click", () => {

showScreen(
btn.dataset.screenTarget
);

});

});

}

function showScreen(id){

document
.querySelectorAll(".screen")
.forEach(screen => {

screen.classList.remove(
"active-screen"
);

});

const target =
document.getElementById(id);

if(target){

target.classList.add(
"active-screen"
);

}

document
.querySelectorAll(".nav-btn")
.forEach(btn => {

btn.classList.remove("active");

if(
btn.dataset.screen === id
){

btn.classList.add(
"active"
);

}

});

document
.querySelectorAll(".bottom-btn")
.forEach(btn => {

btn.classList.remove("active");

if(
btn.dataset.screen === id
){

btn.classList.add(
"active"
);

}

});

}

/* ===================================
   HOME
=================================== */

function renderHome(){

const container =
document.getElementById(
"home-produtos"
);

if(!container) return;

const destaques =
produtos.filter(
item => item.destaque
);

container.innerHTML =
destaques
.map(produtoCard)
.join("");

}

/* ===================================
   CARDÁPIO
=================================== */

function renderCardapio(){

const container =
document.getElementById(
"menu-produtos"
);

if(!container) return;

const filtrados =
produtos.filter(
item =>
item.categoria ===
categoriaAtual
);

container.innerHTML =
filtrados
.map(produtoCard)
.join("");

}

function configurarCategorias(){

const botoes =
document.querySelectorAll(
".categoria-btn"
);

botoes.forEach(btn => {

btn.addEventListener(
"click",
() => {

botoes.forEach(b => {

b.classList.remove(
"active"
);

});

btn.classList.add(
"active"
);

categoriaAtual =
btn.textContent.trim();

renderCardapio();

}
);

});

}

/* ===================================
   CARD PRODUTO
=================================== */

function produtoCard(item){

return `

<div class="produto-card">

<img
src="${item.imagem}"
alt="${item.nome}"
onerror="this.src='https://placehold.co/600x400?text=Produto'"
>

<div class="produto-info">

<h3>${item.nome}</h3>

<p>${item.descricao}</p>

<div class="produto-footer">

<span class="produto-preco">
${formatBRL(item.preco)}
</span>

<button
class="add-btn"
data-id="${item.id}"
>

Adicionar

</button>

</div>

</div>

</div>

`;

}

/* ===================================
   ADD CARRINHO
=================================== */



/* ===================================
   CARRINHO
=================================== */

function renderCarrinho(){

const container =
document.getElementById(
"lista-carrinho"
);

if(!container) return;

if(carrinho.length === 0){

container.innerHTML = `

<div class="empty-cart">

<h3>
Seu carrinho está vazio
</h3>

<p>
Adicione produtos.
</p>

</div>

`;

document.getElementById(
"subtotal"
).textContent =
"R$ 0,00";

document.getElementById(
"total"
).textContent =
"R$ 0,00";

return;

}

container.innerHTML =
carrinho.map(item => `

<div class="cart-item">

<div>

<h4>${item.nome}</h4>

<small>
${formatBRL(item.preco)}
</small>

</div>

<button
onclick="removerCarrinho(${item.id})"
>

Remover

</button>

</div>

`).join("");

const subtotal =
carrinho.reduce(
(total,item)=>
total+item.preco,
0
);

const total =
subtotal + 5;

document.getElementById(
"subtotal"
).textContent =
formatBRL(subtotal);

document.getElementById(
"total"
).textContent =
formatBRL(total);

}

function removerCarrinho(id){

const index =
carrinho.findIndex(
item => item.id === id
);

if(index > -1){

carrinho.splice(
index,
1
);

renderCarrinho();

}

}

/* ===================================
   PAGAMENTO
=================================== */

let metodoPagamento = null;
function configurarPagamento(){

const btn =
document.getElementById(
"btnPagamento"
);

if(btn){

btn.addEventListener(
"click",
() => {

if(
carrinho.length === 0
){

alert(
"Adicione itens ao carrinho."
);

return;

}

showScreen(
"pagamento"
);

}
);

}

const confirmar =
document.getElementById(
"confirmarPagamento"
);

if(confirmar){

confirmar.addEventListener(
"click",
processarPagamento
);

}

document
.querySelectorAll(".payment-option")
.forEach(opcao => {

opcao.addEventListener(
"click",
() => {

document
.querySelectorAll(".payment-option")
.forEach(item => {

item.classList.remove(
"active"
);

});

opcao.classList.add(
"active"
);

metodoPagamento =
opcao.dataset.payment;

}
);

});

}

function processarPagamento(){

    if(!metodoPagamento){

        mostrarToast(
            "Selecione uma forma de pagamento"
        );

        return;

    }

    const btn =
    document.getElementById(
        "confirmarPagamento"
    );

    if(!btn) return;

    btn.disabled = true;

    btn.innerHTML =
    "Processando...";

    setTimeout(() => {

        btn.disabled = false;

        btn.innerHTML =
        "Confirmar Pagamento";

        fidelidade.pontos += 50;

        const pontos =
        document.getElementById(
            "pontosUsuario"
        );

        if(pontos){

            pontos.textContent =
            fidelidade.pontos;

        }

        const numeroPedido =
        Math.floor(
            1000 + Math.random() * 9000
        );

        localStorage.setItem(
            "pedidoNumero",
            numeroPedido
        );

        localStorage.setItem(
            "pedidoPagamento",
            metodoPagamento
        );

        carrinho = [];

        renderCarrinho();

        const pedidoEl =
        document.getElementById(
            "numeroPedido"
        );

        if(pedidoEl){

            pedidoEl.textContent =
            numeroPedido;

        }

        const pagamentoEl =
        document.getElementById(
            "formaPagamentoPedido"
        );

        if(pagamentoEl){

            pagamentoEl.textContent =
            metodoPagamento.toUpperCase();

        }

        showScreen(
            "pedido-sucesso"
        );

    },2000);

}

/* ===================================
   TOAST
=================================== */

function mostrarToast(texto){
const toast =
document.createElement("div");
toast.className = "toast";
toast.innerText = texto;
document.body.appendChild(toast);
setTimeout(() => {
toast.classList.add("show");
},100);
setTimeout(() => {
toast.remove();
},2500);

}

/* ===================================
   FIDELIDADE
=================================== */

function resgatarPremio(
pontosNecessarios
){

if(
fidelidade.pontos <
pontosNecessarios
){

alert(
"Pontos insuficientes."
);

return;

}

fidelidade.pontos -=
pontosNecessarios;

document.getElementById(
"pontosUsuario"
).textContent =
fidelidade.pontos;

alert(
"Prêmio resgatado!"
);

}

/* ===================================
   CONFIG
=================================== */

document.addEventListener(
"change",
(e)=>{

if(
e.target.type ===
"checkbox"
){

console.log(
"Configuração alterada"
);

}

}
);

/* ===================================
   HELPERS
=================================== */

function formatBRL(valor){

return valor.toLocaleString(
"pt-BR",
{
style:"currency",
currency:"BRL"
}
);

}

function formatBRL(valor){

return valor.toLocaleString(
"pt-BR",
{
style:"currency",
currency:"BRL"
}
);

}

/* ===================================
   PROMOÇÕES
=================================== */

function aplicarPromocao(id){

const produto =
produtos.find(
p => p.id === id
);

if(!produto) return;

carrinho.push(produto);

renderCarrinho();

mostrarToast(
"🛒 Oferta adicionada ao carrinho!"
);

}

function resgatarCafeGratis(){

if(fidelidade.pontos < 100){

mostrarToast(
"Você precisa de 100 pontos."
);

return;

}

fidelidade.pontos -= 100;

document.getElementById(
"pontosUsuario"
).textContent =
fidelidade.pontos;

carrinho.push({

id:999,

nome:"Café Regional Grátis",

preco:0

});

renderCarrinho();

mostrarToast(
"☕ Café grátis resgatado!"
);

}

/* ===================================
   PERFIL
=================================== */

function carregarPerfil(){

const saudacao =
document.getElementById(
"saudacaoUsuario"
);

if(saudacao){

saudacao.innerHTML = `

👋 Olá, ${usuario.nome}!

<p>

Continue acumulando pontos e desbloqueie novas recompensas.

</p>

`;

}

}

function mostrarEditorPerfil(){

const editor =
document.getElementById(
"perfilEditor"
);

editor.style.display = "flex";

document.getElementById(
"perfilNome"
).value = usuario.nome;

document.getElementById(
"perfilEmail"
).value = usuario.email;

document.getElementById(
"perfilTelefone"
).value = usuario.telefone;

}

function salvarPerfil(){

usuario.nome =
document.getElementById(
"perfilNome"
).value;

usuario.email =
document.getElementById(
"perfilEmail"
).value;

usuario.telefone =
document.getElementById(
"perfilTelefone"
).value;

carregarPerfil();

atualizarTelaPerfil();

mostrarToast(
"Perfil atualizado com sucesso!"
);

}

function atualizarTelaPerfil(){

const perfilInfo =
document.querySelector(
".profile-info"
);

if(!perfilInfo) return;

perfilInfo.innerHTML = `

<p>
<strong>Nome:</strong>
${usuario.nome}
</p>

<p>
<strong>E-mail:</strong>
${usuario.email}
</p>

<p>
<strong>Telefone:</strong>
${usuario.telefone}
</p>

`;

}

function configurarPagamento(){

    const btn =
    document.getElementById(
        "btnPagamento"
    );

    if(btn){

        btn.addEventListener(
            "click",
            () => {

                if(
                    carrinho.length === 0
                ){

                    alert(
                        "Adicione itens ao carrinho."
                    );

                    return;

                }

                showScreen(
                    "pagamento"
                );

            }
        );

    }

    const confirmar =
    document.getElementById(
        "confirmarPagamento"
    );

    if(confirmar){

        confirmar.addEventListener(
            "click",
            processarPagamento
        );

    }

    document
    .querySelectorAll(".payment-option")
    .forEach(opcao => {

        opcao.addEventListener(
            "click",
            () => {

                document
                .querySelectorAll(".payment-option")
                .forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });

                opcao.classList.add(
                    "active"
                );

                metodoPagamento =
                opcao.dataset.payment;

            }
        );

    });

}