      const participantes = [];
      const form = document.getElementById("form");
      const inputNome = document.getElementById("nome");
      const lista = document.getElementById("lista");
      const total = document.getElementById("total");
      const alerta = document.getElementById("alerta");
      const resultado = document.getElementById("resultado");

      function mostrarAlerta(msg, tipo = "success") {
        alerta.innerHTML = `<div class="alert alert-${tipo} alert-dismissible fade show">${msg}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
        setTimeout(() => alerta.querySelector(".alert")?.remove(), 3000);
      }

      function normalizar(nome) {
        return nome
          .trim()
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
      }

      function renderizar() {
        lista.innerHTML = participantes.length
          ? participantes
              .map(
                (n, i) => `<li><span> ${n}</span>
                <button class="btn btn-sm btn-outline-danger" onclick="remover(${i})">✕</button></li>`,
              )
              .join("")
          : '<li class="text-muted">Nenhum participante ainda.</li>';
        total.textContent = participantes.length;
      }

      function adicionar(nome) {
        nome = nome.trim();
        if (nome.length < 2)
          return mostrarAlerta(" Nome muito curto.", "warning");
        if (participantes.some((p) => normalizar(p) === normalizar(nome)))
          return mostrarAlerta(` "${nome}" já existe.`, "warning");
        participantes.push(nome);
        mostrarAlerta(` "${nome}" adicionado!`);
      }

      function remover(i) {
        participantes.splice(i, 1);
        resultado.innerHTML = "";
        renderizar();
      }

      function embaralhar(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      }

      function sortear() {
        resultado.innerHTML = "";
        if (participantes.length < 2)
          return (resultado.innerHTML =
            '<div class="alert alert-warning"> Adicione pelo menos 2 participantes!</div>');

        const pares = gerarPares(participantes);
        resultado.innerHTML = `<div class="resultado">
            <h3 class="h5 text-center mb-3">🎉 Resultado 🎉</h3>
            ${pares.map((p, i) => `<p><strong>${i + 1}.</strong> 🎅 <strong>${p.de}</strong> ➜ 🎁 <strong>${p.para}</strong></p>`).join("")}
        </div>`;
      }

      function gerarPares(lista) {
        for (let t = 0; t < 1000; t++) {
          const a = embaralhar(lista),
            b = embaralhar(lista);
          if (a.every((n, i) => n !== b[i]))
            return a.map((n, i) => ({ de: n, para: b[i] }));
        }
       
        const a = embaralhar(lista);
        return a.map((n, i) => ({ de: n, para: a[(i + 1) % a.length] }));
      }

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        adicionar(inputNome.value);
        inputNome.value = "";
        inputNome.focus();
        renderizar();
        resultado.innerHTML = "";
      });

      document.getElementById("sortear").addEventListener("click", sortear);
      document.getElementById("limpar").addEventListener("click", () => {
        if (participantes.length && confirm("Limpar toda a lista?")) {
          participantes.length = 0;
          resultado.innerHTML = "";
          renderizar();
        }
      });

      renderizar();