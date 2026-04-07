"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const entrada_1 = __importDefault(require("../io/entrada"));
const funcionario_1 = __importDefault(require("../models/funcionario"));
class CadastrarFuncionario {
    cadastrarFuncionario() {
        console.log("Cadastro de Funcionário");
        let entrada = new entrada_1.default();
        let id = entrada.receberTexto("Digite o ID do funcionário: ");
        let nome = entrada.receberTexto("Digite o nome do funcionário: ");
        let telefone = entrada.receberTexto("Digite o telefone do funcionário: ");
        let endereco = entrada.receberTexto("Digite o endereço do funcionário: ");
        let usuario = entrada.receberTexto("Digite o nome de usuário do funcionário: ");
        let senha = entrada.receberTexto("Digite a senha do funcionário: ");
        let nivelPermissao = entrada.receberTexto("Digite o nível de permissão do funcionário (ADMINISTRADOR, ENGENHEIRO, OPERADOR): ");
        let funcionario = new funcionario_1.default(id, nome, telefone, endereco, usuario, senha, nivelPermissao);
        funcionario.salvar();
        console.log("Funcionário cadastrado com sucesso!");
    }
}
exports.default = CadastrarFuncionario;
