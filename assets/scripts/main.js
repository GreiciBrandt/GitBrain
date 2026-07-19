import { buscarVagas, salvarPerfil, carregarPerfil } from "./dados.js";
import { criarContadorAnalises } from "./motor.js";
import { renderizarCards, renderizarDestaque, exibirMensagemStatus, limparMensagemStatus } from "./ui.js";

const form = document.getElementById("perfil-form");
const vagasContainer = document.getElementById("vagas-container");
const destaqueContainer = document.getElementById("destaque-container");
const statusContainer = document.getElementById("status-container");

// Inicializa a Closure do contador de análises
const incrementarAnalise = criarContadorAnalises();

// RF16: Exemplo de uso do depurador consciente instruído
function depurarProcesso(vagas) {
  // eslint-disable-next-line no-debugger
  debugger; // Remova o comentário se quiser pausar e avaliar o escopo das variáveis no DevTools
  console.log("Total de vagas mapeadas para análise:", vagas.length);
}

// Inicializa a página e preenche se houver cache no localStorage
document.addEventListener("DOMContentLoaded", async () => {
  const perfilSalvo = carregarPerfil();
  if (perfilSalvo) {
    document.getElementById("nome").value = perfilSalvo.nome;
    document.getElementById("area").value = perfilSalvo.area;
    document.getElementById("habilidades").value = perfilSalvo.habilidades.join(", ");
    document.getElementById("experiencia").value = perfilSalvo.experiencia;
    
    // Executa a análise automaticamente caso o perfil exista
    executarAnaliseCompleta(perfilSalvo);
  }
});

// RF10: Eventos do Formulário e Validação PreventDefault
form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const nomeInput = document.getElementById("nome");
  const areaSelect = document.getElementById("area");
  const habilidadesInput = document.getElementById("habilidades");
  const experienciaInput = document.getElementById("experiencia");

  let valid = true;

  // Limpa erros anteriores
  document.querySelectorAll(".error-message").forEach(el => el.textContent = "");

  if (!nomeInput.value.trim()) {
    document.getElementById("erro-nome").textContent = "O nome é obrigatório.";
    valid = false;
  }
  if (!areaSelect.value) {
    document.getElementById("erro-area").textContent = "Selecione uma área de atuação.";
    valid = false;
  }
  if (!habilidadesInput.value.trim()) {
    document.getElementById("erro-habilidades").textContent = "Informe pelo menos uma habilidade.";
    valid = false;
  }
  if (experienciaInput.value === "" || Number(experienciaInput.value) < 0) {
    document.getElementById("erro-experiencia").textContent = "Informe uma experiência válida.";
    valid = false;
  }

  if (!valid) return;

  const perfil = {
    nome: nomeInput.value.trim(),
    area: areaSelect.value,
    habilidades: habilidadesInput.value.split(",").map(h => h.trim()).filter(h => h.length > 0),
    experiencia: Number(experienciaInput.value)
  };

  // Salva no localStorage
  salvarPerfil(perfil);
  
  // Executa o fluxo principal
  executarAnaliseCompleta(perfil);
});

async function executarAnaliseCompleta(perfil) {
  try {
    destaqueContainer.innerHTML = "";
    vagasContainer.innerHTML = "";
    // Estado 1: Carregando
    exibirMensagemStatus("Carregando catálogo de vagas da GitBrain...", "info", statusContainer);

    const listaVagas = await buscarVagas();

    // Estado 2: Vazio
    if (listaVagas.length === 0) {
      exibirMensagemStatus("Nenhuma vaga ativa encontrada no momento.", "vazio", statusContainer);
      return;
    }

    limparMensagemStatus(statusContainer);

    // Mapeamento aplicando as regras de negócio do motor
    const vagasMapeadas = listaVagas.map(vaga => {
      return {
        vaga: vaga,
        analise: vaga.calcularCompatibilidade(perfil.habilidades)
      };
    });

    // Executa depuração demonstrativa (Requisito RF16)
    depurarProcesso(vagasMapeadas);

    // Renderiza os Cards e passa a função de Destaque como callback
    renderizarCards(vagasMapeadas, vagasContainer, (dadosProcessados) => {
      renderizarDestaque(dadosProcessados, destaqueContainer);
    });

    const totalDeVerificacoes = incrementarAnalise();
    console.log(`Análise GitBrain executada com sucesso! Vezes calculadas nesta sessão: ${totalDeVerificacoes}`);

  } catch (error) {
    // Estado 3: Erro
    exibirMensagemStatus(`Ocorreu um erro ao processar as vagas: ${error.message}`, "erro", statusContainer);
  }
}