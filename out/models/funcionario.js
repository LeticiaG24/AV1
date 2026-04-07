"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
class Funcionario {
    constructor(id, nome, telefone, endereco, usuario, senha, nivelPermissao) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
        this.endereco = endereco;
        this.usuario = usuario;
        this.senha = senha;
        this.nivelPermissao = nivelPermissao;
    }
    autenticar(usuario, senha) {
        return this.usuario === usuario && this.senha === senha;
    }
    salvar() {
        const caminho = "data/funcionarios.json";
        let funcionarios = [];
        if (fs_1.default.existsSync(caminho)) {
            const dados = fs_1.default.readFileSync(caminho, "utf-8");
            if (dados) {
                try {
                    funcionarios = JSON.parse(dados);
                }
                catch (_a) {
                    funcionarios = [];
                }
            }
        }
        funcionarios.push(this);
        fs_1.default.writeFileSync(caminho, JSON.stringify(funcionarios, null, 2));
    }
    static carregar() {
        const caminho = "data/funcionarios.json";
        if (!fs_1.default.existsSync(caminho)) {
            return [];
        }
        const dados = fs_1.default.readFileSync(caminho, "utf-8");
        if (!dados) {
            return [];
        }
        try {
            const lista = JSON.parse(dados);
            return lista.map((a) => new Funcionario(a.id, a.nome, a.telefone, a.endereco, a.usuario, a.senha, a.nivelPermissao));
        }
        catch (_a) {
            return [];
        }
    }
}
exports.default = Funcionario;
