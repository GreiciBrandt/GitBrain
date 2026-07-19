// POO: Classe Base Vaga
export class Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade) {
    this.id = id;
    this.empresa = empresa;
    this.cargo = cargo;
    this.requisitos = requisitos; // Array de strings
    this.salario = salario;
    this.modalidade = modalidade;
  }

  // RF03: Método usando this para calcular compatibilidade
  calcularCompatibilidade(habilidadesCandidato) {
    const skillsCandidatoNormalizadas = habilidadesCandidato.map(s => s.trim().toLowerCase());
    
    // RF06: Uso do método filter
    const encontradas = this.requisitos.filter(req => 
      skillsCandidatoNormalizadas.includes(req.toLowerCase())
    );

    const faltantes = this.requisitos.filter(req => 
      !skillsCandidatoNormalizadas.includes(req.toLowerCase())
    );

    const percentual = this.requisitos.length > 0 
      ? Math.round((encontradas.length / this.requisitos.length) * 100) 
      : 0;

    // RF04: Classificação usando if/else
    let classificacao = "Baixa";
    if (percentual >= 80) classificacao = "Alta";
    else if (percentual >= 50) classificacao = "Média";

    return { percentual, classificacao, encontradas, faltantes };
  }
}

// RF07: Classe Herdada (Herança Justificada para expandir propriedades de exibição)
export class VagaFrontEnd extends Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade, senioridade) {
    super(id, empresa, cargo, requisitos, salario, modalidade);
    this.senioridade = senioridade; // Novo atributo específico
  }

  // Sobrescrita de método para customizar o rótulo do Cargo
  obterNomeExibicao() {
    return `[${this.senioridade}] ${this.cargo} na ${this.empresa}`;
  }
}

// RF08: Closure para criar um contador de análises na sessão
export function criarContadorAnalises() {
  let contagem = 0;
  return function() {
    contagem++;
    return contagem;
  };
}