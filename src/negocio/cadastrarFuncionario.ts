import Entrada from "../io/entrada";
import NivelPermissao from "../enums/nivelPermissao";
import Funcionario from "../models/funcionario";

export default class CadastrarFuncionario {
    public cadastrarFuncionario(): void {
        console.log("Cadastro de Funcionário");
        let entrada = new Entrada();
        let id = entrada.receberTexto("Digite o ID do funcionário: ");
        let nome = entrada.receberTexto("Digite o nome do funcionário: ");
        let telefone = entrada.receberTexto("Digite o telefone do funcionário: ");
        let endereco = entrada.receberTexto("Digite o endereço do funcionário: ");
        let usuario = entrada.receberTexto("Digite o nome de usuário do funcionário: ");
        let senha = entrada.receberTexto("Digite a senha do funcionário: ");
        let nivelPermissao = entrada.receberTexto("Digite o nível de permissão do funcionário (ADMINISTRADOR, ENGENHEIRO, OPERADOR): ") as NivelPermissao;
        let funcionario = new Funcionario(id, nome, telefone, endereco, usuario, senha, nivelPermissao);
        funcionario.salvar();
        console.log("Funcionário cadastrado com sucesso!");
    }
}