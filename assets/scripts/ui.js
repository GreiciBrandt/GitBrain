// RF11: Render Dinâmico no DOM via JavaScript Puro
export function renderizarCards(vagasComAnalise, container, callbackDestaque) {
  container.innerHTML = "";

  vagasComAnalise.forEach(({ vaga, analise }) => {
    const card = document.createElement("article");
    card.classList.add("vaga-card", `status-${analise.classificacao.toLowerCase()}`);

    card.innerHTML = `
      <h3>${vaga.obterNomeExibicao()}</h3>
      <p><strong>Modalidade:</strong> ${vaga.modalidade} | <strong>Salário:</strong> R$ ${vaga.salario}</p>
      <div class="match-badge">Match: ${analise.percentual}% (${analise.classificacao})</div>
      <p><strong>Habilidades Encontradas:</strong> ${analise.encontradas.join(", ") || "Nenhuma"}</p>
      <p><strong>Faltam Preencher:</strong> <span class="text-danger">${analise.faltantes.join(", ") || "Nenhuma!"}</span></p>
    `;
    container.appendChild(card);
  });

  // Executa o callback passando a melhor vaga processada
  if (vagasComAnalise.length > 0 && typeof callbackDestaque === "function") {
    callbackDestaque(vagasComAnalise);
  }
}

export function renderizarDestaque(vagasComAnalise, container) {
  container.innerHTML = "";
  
  // RF06: Uso do Reduce para encontrar o maior percentual (critério de desempate por experiência)
  const melhorMatch = vagasComAnalise.reduce((melhor, atual) => {
    if (!melhor) return atual;
    if (atual.analise.percentual > melhor.analise.percentual) return atual;
    return melhor;
  }, null);

  if (melhorMatch && melhorMatch.analise.percentual > 0) {
    const div = document.createElement("div");
    div.classList.add("destaque-box");
    
    // Gerar recomendação de estudo baseada na primeira habilidade faltante
    const recomendacao = melhorMatch.analise.faltantes.length > 0 
      ? `Recomendamos focar seus estudos urgentes em **${melhorMatch.analise.faltantes[0]}** para maximizar sua contratação.`
      : "Seu perfil é ideal para esta vaga! Prepare o seu currículo.";

    div.innerHTML = `
      <h2>🎯 GitBrain Recomenda: Melhor Oportunidade</h2>
      <p>A vaga ideal para você é <strong>${melhorMatch.vaga.cargo}</strong> na <strong>${melhorMatch.vaga.empresa}</strong> com <strong>${melhorMatch.analise.percentual}%</strong> de compatibilidade.</p>
      <p class="recomendacao-texto">💡 ${recomendacao}</p>
    `;
    container.appendChild(div);
  }
}

export function exibirMensagemStatus(mensagem, tipo, container) {
  container.innerHTML = `<p class="status-msg msg-${tipo}">${mensagem}</p>`;
}

export function limparMensagemStatus(container) {
  container.innerHTML = "";
}