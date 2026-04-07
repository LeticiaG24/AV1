"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
class Teste {
    constructor(tipo, resultado) {
        this.tipo = tipo;
        this.resultado = resultado;
    }
    salvar() {
        const caminho = "data/teste.json";
        let testes = [];
        if (fs_1.default.existsSync(caminho)) {
            const dados = fs_1.default.readFileSync(caminho, "utf-8");
            if (dados) {
                try {
                    testes = JSON.parse(dados);
                }
                catch (_a) {
                    testes = [];
                }
            }
        }
        testes.push(this);
        fs_1.default.writeFileSync(caminho, JSON.stringify(testes, null, 2));
    }
}
exports.default = Teste;
