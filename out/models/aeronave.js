"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const relatorio_1 = __importDefault(require("./relatorio"));
const peca_1 = __importDefault(require("./peca"));
const etapa_1 = __importDefault(require("./etapa"));
const teste_1 = __importDefault(require("./teste"));
const fs_1 = __importDefault(require("fs"));
const funcionario_1 = __importDefault(require("./funcionario"));
class Aeronave {
    constructor(codigo, modelo, tipo, capacidade, alcance, pecas = [], etapas = [], testes = [], relatorio) {
        this.pecas = [];
        this.etapas = [];
        this.testes = [];
        this.codigo = codigo;
        this.modelo = modelo;
        this.tipo = tipo;
        this.capacidade = capacidade;
        this.alcance = alcance;
        this.pecas = pecas;
        this.etapas = etapas;
        this.testes = testes;
        this.relatorio = relatorio || new relatorio_1.default();
    }
    detalhes() {
        console.log(`Código: ${this.codigo}`);
        console.log(`Modelo: ${this.modelo}`);
        console.log(`Tipo: ${this.tipo}`);
        console.log(`Capacidade: ${this.capacidade} passageiros`);
        console.log(`Alcance: ${this.alcance}`);
    }
    adicionarPeca(peca) {
        this.pecas.push(peca);
    }
    adicionarEtapa(etapa) {
        this.etapas.push(etapa);
    }
    adicionarTeste(teste) {
        this.testes.push(teste);
    }
    salvar() {
        const caminho = "data/aeronaves.json";
        let aeronaves = [];
        if (fs_1.default.existsSync(caminho)) {
            const dados = fs_1.default.readFileSync(caminho, "utf-8");
            if (dados) {
                try {
                    aeronaves = JSON.parse(dados);
                }
                catch (_a) {
                    aeronaves = [];
                }
            }
        }
        aeronaves.push(this);
        fs_1.default.writeFileSync(caminho, JSON.stringify(aeronaves, null, 2));
    }
    static carregar() {
        const caminho = "data/aeronaves.json";
        if (!fs_1.default.existsSync(caminho)) {
            return [];
        }
        const dados = fs_1.default.readFileSync(caminho, "utf-8");
        if (!dados) {
            return [];
        }
        try {
            const lista = JSON.parse(dados);
            return lista.map((a) => new Aeronave(a.codigo, a.modelo, a.tipo, a.capacidade, a.alcance, 
            // ✅ PECAS
            a.pecas
                ? a.pecas.map((p) => new peca_1.default(p.nome, p.tipo, p.fornecedor, p.status))
                : [], 
            // ✅ ETAPAS
            a.etapas
                ? a.etapas.map((e) => new etapa_1.default(e.nome, e.prazo, e.status, e.funcionarios
                    ? e.funcionarios.map((f) => new funcionario_1.default(f.id, f.nome, f.telefone, f.endereco, f.usuario, f.senha, f.nivelPermissao))
                    : []))
                : [], a.testes
                ? a.testes.map((t) => new teste_1.default(t.tipo, t.resultado))
                : []));
        }
        catch (_a) {
            return [];
        }
    }
}
exports.default = Aeronave;
