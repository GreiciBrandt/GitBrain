import { VagaFrontEnd } from "./motor.js";

// RF13: Fetch das vagas tratando explicitamente os 3 estados
export async function buscarVagas() {
  const resposta = await fetch("./assets/dados/vagas.json");
  
  if (!resposta.ok) {
    throw new Error("Não foi possível conectar ao servidor de vagas.");
  }
  
  const dadosBrutos = await resposta.json();
  
  if (!dadosBrutos || dadosBrutos.length === 0) {
    return [];
  }

  // Liga o JSON transformando em instâncias de classes via Map
  return dadosBrutos.map(v => new VagaFrontEnd(
    v.id, v.empresa, v.cargo, v.requisitos, v.salario, v.modalidade, v.senioridade
  ));
}

// RF14: Persistência com LocalStorage
export function salvarPerfil(perfil) {
  localStorage.setItem("gitbrain_perfil", JSON.stringify(perfil));
}

export function carregarPerfil() {
  const dados = localStorage.getItem("gitbrain_perfil");
  // Trata o null da primeira visita de forma segura
  return dados ? JSON.parse(dados) : null;
}