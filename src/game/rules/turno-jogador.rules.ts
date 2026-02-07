import { Jogador } from "../../utilities/interfaces/jogador.interface.js"
import { calcFileira } from "../logic/calc-forca-fileira.logic.js"
import { calcForcaTotal } from "../logic/calc-forca-total.logic.js"

export function turnoJogador(pAtual: Jogador, oponente: Jogador) {
    const somaTotal = calcForcaTotal(pAtual)

    const somaCerco = calcFileira(pAtual, "Cerco")
    const somaMid = calcFileira(pAtual, "Mid-Range")
    const somaFront = calcFileira(pAtual, "Front")

    console.log("=== SUAS INFORMAÇÕES ===\n")

    console.log(`força atual: ${somaTotal}`)
    console.log(`força do cerco atual: ${somaCerco}`)
    console.log(`força do mid atual: ${somaMid}`)
    console.log(`força do front atual: ${somaFront}`)

    console.log("\n=== INFORMAÇÃO DO INIMIGO ===")

    const somaTotalInimigo = calcForcaTotal(oponente)

    const somaCercoI = calcFileira(oponente, "Cerco")
    const somaMidI = calcFileira(oponente, "Mid-Range")
    const somaFrontI = calcFileira(oponente, "Front")

    console.log(`força atual: ${somaTotalInimigo}`)
    console.log(`força do cerco atual: ${somaCercoI}`)
    console.log(`força do mid atual: ${somaMidI}`)
    console.log(`força do front atual: ${somaFrontI}`)
}
