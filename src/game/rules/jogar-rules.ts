import { Jogador } from "../../utilities/interfaces/jogador.interface.js"
import { decisao } from "../IA/decision/estrategia.decision.js"
import { calcForcaTotal } from "../logic/calc-forca-total.logic.js"
import { turnoJogador } from "./turno-jogador.rules.js"
let fim: boolean = false
export function jogar(p1: Jogador, p2: Jogador) {
    console.log("=== INICIO DA PARTIDA ===\n")
    console.log(`${p1.nick.toUpperCase()} VS ${p2.nick.toUpperCase()}\n`)

    let turno = 1

    while (fim !== true) {
        console.log(`\n--- TURNO ${turno} ---`)

        if (p1.mao.length > 0 && !p1.passou) {
            console.log(`\n${p1.nick} vai lançar uma carta ?`)
            decisao(p1, p2)
        } else {
            p1.passou = true
            console.log(`${p1.nick} preferiu deixar quieto`)
        }

        turnoJogador(p1, p2)

        if (p2.mao.length > 0 && !p2.passou) {
            console.log(`\n${p2.nick} vai lançar uma carta ?`)
            decisao(p2, p1)
        } else {
            p2.passou = true
            console.log(`${p2.nick} 'num compensa kk'`)
        }

        if (p1.passou && p2.passou) {
            break
        }

        turno++
    }
    const forcaP1 = calcForcaTotal(p1)
    const forcaP2 = calcForcaTotal(p2)

    console.log(`\n=== FIM DE JOGO ===`)
    console.log(`${p1.nick}: ${forcaP1} pontos`)
    console.log(`${p2.nick}: ${forcaP2} pontos\n`)

    if (forcaP1 > forcaP2) {
        console.log(`${p1.nick.toUpperCase()} VENCEU XD`)
    } else if (forcaP2 > forcaP1) {
        console.log(`${p2.nick.toUpperCase()} VENCEU XD`)
    } else {
        console.log(`EMPATARAM X(`)
    }
}
