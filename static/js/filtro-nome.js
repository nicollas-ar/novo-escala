// "Quando eu sirvo?": mostra só as missas em que a pessoa escolhida está na escala.
// A escolha fica guardada neste aparelho para a próxima visita.
(() => {
  const caixa = document.getElementById("busca-nome");
  const filtro = document.getElementById("filtro-nome");
  const resumo = document.getElementById("filtro-resumo");
  if (!caixa || !filtro) return;
  const CHAVE = "escala-limao:meu-nome";
  const missas = Array.from(document.querySelectorAll(".lista-missas .missa"));

  function guardar(valor) {
    try {
      if (valor) localStorage.setItem(CHAVE, valor);
      else localStorage.removeItem(CHAVE);
    } catch (e) { /* navegador sem armazenamento: só não lembra */ }
  }

  function aplicar() {
    const nome = filtro.value;
    let total = 0;
    missas.forEach((missa) => {
      let tem = false;
      missa.querySelectorAll("li[data-nome]").forEach((li) => {
        const eu = nome && li.dataset.nome === nome;
        li.classList.toggle("destaque", eu);
        if (eu) tem = true;
      });
      missa.hidden = Boolean(nome) && !tem;
      if (tem) total++;
    });
    if (!nome) resumo.textContent = "";
    else if (total === 0) resumo.textContent = nome + " não está em nenhuma das próximas escalas.";
    else resumo.textContent = nome + " serve em " + total + (total === 1 ? " missa." : " missas.");
  }

  let salvo = "";
  try { salvo = localStorage.getItem(CHAVE) || ""; } catch (e) { /* ignora */ }
  if (salvo && Array.from(filtro.options).some((o) => o.value === salvo)) filtro.value = salvo;

  filtro.addEventListener("change", () => { guardar(filtro.value); aplicar(); });
  caixa.hidden = false;
  aplicar();
})();
