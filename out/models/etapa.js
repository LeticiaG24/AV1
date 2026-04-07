"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const statusEtapa_1 = __importDefault(require("../enums/statusEtapa"));
const fs_1 = __importDefault(require("fs"));
class Etapa {
    constructor(nome, prazo, status, funcionarios = []) {
        this.nome = nome;
        this.prazo = prazo;
        this.status = status;
        this.funcionarios = funcionarios;
    }
    iniciar() {
        this.status = statusEtapa_1.default.ANDAMENTO;
    }
    finalizar() {
        this.status = statusEtapa_1.default.CONCLUIDA;
    }
    associarFuncionario(funcionario) {
        if (this.funcionarios.some(a => a.id === funcionario.id)) {
            console.log("Funcionário já associado a esta etapa.");
            return;
        }
        else {
            this.funcionarios.push(funcionario);
        }
    }
    listarFuncionarios() {
        return this.funcionarios;
    }
    salvar() {
        const caminho = "data/etapas.json";
        let etapas = [];
        if (fs_1.default.existsSync(caminho)) {
            const dados = fs_1.default.readFileSync(caminho, "utf-8");
            if (dados) {
                try {
                    etapas = JSON.parse(dados);
                }
                catch (_a) {
                    etapas = [];
                }
            }
        }
        etapas.push(this);
        fs_1.default.writeFileSync(caminho, JSON.stringify(etapas, null, 2));
    }
    static carregar() {
        const caminho = "data/etapas.json";
        if (!fs_1.default.existsSync(caminho)) {
            return [];
        }
        const dados = fs_1.default.readFileSync(caminho, "utf-8");
        if (!dados) {
            return [];
        }
        try {
            const lista = JSON.parse(dados);
            return lista.map((a) => new Etapa(a.nome, a.prazo, a.status, a.funcionarios));
        }
        catch (_a) {
            return [];
        }
    }
}
exports.default = Etapa;
