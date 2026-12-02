// Evita que um toque duplo envie o mesmo formulário duas vezes
// (por exemplo, criar a mesma missa ou sortear de novo sem querer).
(() => {
  document.addEventListener("submit", (evento) => {
    const form = evento.target;
    if (evento.defaultPrevented || form.method.toLowerCase() !== "post") return;
    if (form.dataset.enviando) {
      evento.preventDefault();
      return;
    }
    form.dataset.enviando = "1";
    const botao = evento.submitter;
    if (botao && botao.tagName === "BUTTON") {
      botao.classList.add("enviando");
      botao.setAttribute("aria-busy", "true");
    }
  });

  // Ao voltar para a página pelo botão "voltar", libera os formulários de novo.
  window.addEventListener("pageshow", () => {
    document.querySelectorAll("form[data-enviando]").forEach((form) => {
      delete form.dataset.enviando;
      form.querySelectorAll(".enviando").forEach((b) => {
        b.classList.remove("enviando");
        b.removeAttribute("aria-busy");
      });
    });
  });

  // Botão "Mostrar" nos campos de senha.
  document.querySelectorAll('input[type="password"][data-mostrar-senha]').forEach((campo) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn btn-contorno btn-pequeno";
    botao.textContent = "Mostrar";
    botao.setAttribute("aria-pressed", "false");
    botao.addEventListener("click", () => {
      const mostrar = campo.type === "password";
      campo.type = mostrar ? "text" : "password";
      botao.textContent = mostrar ? "Ocultar" : "Mostrar";
      botao.setAttribute("aria-pressed", String(mostrar));
      campo.focus();
    });
    const linha = document.createElement("span");
    linha.className = "campo-senha";
    campo.replaceWith(linha);
    linha.append(campo, botao);
  });
})();
