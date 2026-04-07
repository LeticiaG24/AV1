import Entrada from "../io/entrada";
import RegistrarAeronave from "../negocio/registrarAeronave";
import CadastrarPeca from "../negocio/cadastrarPeca";
import CadastrarFuncionario from "../negocio/cadastrarFuncionario";
import CadastrarEtapa from "../negocio/cadastrarEtapa";
import AssociarFuncionarioEtapa from "../negocio/associarFuncionarioEtapa";
import CadastrarTeste from "../negocio/cadastrarTeste";
import Relatorio from "../models/relatorio";

console.log("Bem vindo ao Aerocode!")

let execucao = true

while(execucao){
    console.log("Opções:")
    console.log("0 - Sair")
    console.log("1 - Cadastrar Aeronave")
    console.log("2 - Cadastrar Peça")
    console.log("3 - Cadastrar Etapa")
    console.log("4 - Cadastrar Teste")
    console.log("5 - Cadastrar Funcionário")
    console.log("6 - Gerar Relatório")
    console.log("7 - Associar Funcionário a Etapa")

    let entrada = new Entrada();
    let opcao = entrada.receberNumero("Digite a opção desejada: ")

    switch(opcao){
        case 0:
            execucao = false
            console.log("Até mais!")
            break;
        case 1:
            console.log("Opção 1 selecionada: Cadastrar Aeronave")
            let registrarAeronave = new RegistrarAeronave();
            registrarAeronave.registrarAeronave();
            break
        case 2:
            console.log("Opção 2 selecionada: Cadastrar Peça")
            let cadastrarPeca = new CadastrarPeca();
            cadastrarPeca.cadastrarPeca();
            break
        case 3:
            console.log("Opção 3 selecionada: Cadastrar Etapa")
            let cadastrarEtapa = new CadastrarEtapa();
            cadastrarEtapa.cadastrarEtapa();
            break
        case 4:
            console.log("Opção 4 selecionada: Cadastrar Teste")
            let cadastrarTeste = new CadastrarTeste();
            cadastrarTeste.cadastrarTeste();
            break
        case 5:
            console.log("Opção 5 selecionada: Cadastrar Funcionário")
            let cadastrarFuncionario = new CadastrarFuncionario();
            cadastrarFuncionario.cadastrarFuncionario();
            break
        case 6:
            console.log("Opção 6 selecionada: Gerar Relatório")
            let gerarRelatorio = new Relatorio();
            gerarRelatorio.gerarRelatorio();
            break
        case 7:
            console.log("Opção 7 selecionada: Associar Funcionário a Etapa")
            let associarFuncionarioEtapa = new AssociarFuncionarioEtapa();
            associarFuncionarioEtapa.selecionarFuncionario();
            break
        default:
            console.log("Opção inválida. Tente novamente.")
    }

}