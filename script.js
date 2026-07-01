document.getElementById("pedido").addEventListener("click",()=>{

const numero="5511999999999";

const mensagem="Olá! Gostaria de fazer um pedido.";

window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);

});