"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const entrada_1 = __importDefault(require("../io/entrada"));
const registrarAeronave_1 = __importDefault(require("../negocio/registrarAeronave"));
const cadastrarPeca_1 = __importDefault(require("../negocio/cadastrarPeca"));
const cadastrarFuncionario_1 = __importDefault(require("../negocio/cadastrarFuncionario"));
const cadastrarEtapa_1 = __importDefault(require("../negocio/cadastrarEtapa"));
const associarFuncionarioEtapa_1 = __importDefault(require("../negocio/associarFuncionarioEtapa"));
const cadastrarTeste_1 = __importDefault(require("../negocio/cadastrarTeste"));
const relatorio_1 = __importDefault(require("../models/relatorio"));
console.log("Bem vindo ao Aerocode!");
let execucao = true;
while (execucao) {
    console.log("Opções:");
    console.log("0 - Sair");
    console.log("1 - Cadastrar Aeronave");
    console.log("2 - Cadastrar Peça");
    console.log("3 - Cadastrar Etapa");
    console.log("4 - Cadastrar Teste");
    console.log("5 - Cadastrar Funcionário");
    console.log("6 - Gerar Relatório");
    console.log("7 - Associar Funcionário a Etapa");
    let entrada = new entrada_1.default();
    let opcao = entrada.receberNumero("Digite a opção desejada: ");
    switch (opcao) {
        case 0:
            execucao = false;
            console.log("Até mais!");
            break;
        case 1:
            console.log("Opção 1 selecionada: Cadastrar Aeronave");
            let registrarAeronave = new registrarAeronave_1.default();
            registrarAeronave.registrarAeronave();
            break;
        case 2:
            console.log("Opção 2 selecionada: Cadastrar Peça");
            let cadastrarPeca = new cadastrarPeca_1.default();
            cadastrarPeca.cadastrarPeca();
            break;
        case 3:
            console.log("Opção 3 selecionada: Cadastrar Etapa");
            let cadastrarEtapa = new cadastrarEtapa_1.default();
            cadastrarEtapa.cadastrarEtapa();
            break;
        case 4:
            console.log("Opção 4 selecionada: Cadastrar Teste");
            let cadastrarTeste = new cadastrarTeste_1.default();
            cadastrarTeste.cadastrarTeste();
            break;
        case 5:
            console.log("Opção 5 selecionada: Cadastrar Funcionário");
            let cadastrarFuncionario = new cadastrarFuncionario_1.default();
            cadastrarFuncionario.cadastrarFuncionario();
            break;
        case 6:
            console.log("Opção 6 selecionada: Gerar Relatório");
            let gerarRelatorio = new relatorio_1.default();
            gerarRelatorio.gerarRelatorio();
            break;
        case 7:
            console.log("Opção 7 selecionada: Associar Funcionário a Etapa");
            let associarFuncionarioEtapa = new associarFuncionarioEtapa_1.default();
            associarFuncionarioEtapa.selecionarFuncionario();
            break;
        default:
            console.log("Opção inválida. Tente novamente.");
    }
}
