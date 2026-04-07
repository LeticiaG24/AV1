import ResultadoTeste from "../enums/resultadoTeste";
import TipoTeste from "../enums/tipoTeste";
import fs from "fs";

export default class Teste {
    public tipo: TipoTeste
    public resultado: ResultadoTeste

    constructor(tipo: TipoTeste, resultado: ResultadoTeste) {
        this.tipo = tipo;
        this.resultado = resultado;
    }

    public salvar(): void {
        const caminho = "data/teste.json";

        let testes: Teste[] = [];

        if (fs.existsSync(caminho)) {
        const dados = fs.readFileSync(caminho, "utf-8");

        if (dados) {
            try {
                testes = JSON.parse(dados);
            } catch {
                testes = [];
            }
        }
        }

        testes.push(this);
        fs.writeFileSync(caminho, JSON.stringify(testes, null, 2));
    }
}