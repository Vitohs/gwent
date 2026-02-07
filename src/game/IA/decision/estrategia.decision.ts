import { Jogador } from "../../../utilities/interfaces/jogador.interface.js"
import { calcFileira } from "../../logic/calc-forca-fileira.logic.js"
import { calcForcaTotal } from "../../logic/calc-forca-total.logic.js"
import { maisForte } from "../logic/cara-mais-forte-logic.js"
import { temClima } from "../logic/tem-clima.logic.js"
import { jogarCarta } from "./jogar-carta.decision.js"

export function decisao(pAtual: Jogador, oponente: Jogador) {
    const cartaMaisForte = maisForte(pAtual)
    const possuiClima: boolean = temClima(pAtual)
    const somaTotal = calcForcaTotal(pAtual)

    const somaCerco = calcFileira(pAtual, "Cerco")
    const somaMid = calcFileira(pAtual, "Mid-Range")
    const somaFront = calcFileira(pAtual, "Front")

    const somaTotalInimigo = calcForcaTotal(oponente)

    const somaCercoI = calcFileira(oponente, "Cerco")
    const somaMidI = calcFileira(oponente, "Mid-Range")
    const somaFrontI = calcFileira(oponente, "Front")

    if (somaTotal > somaTotalInimigo + 15) {
        pAtual.passou = true
        return true
    }

    if (possuiClima) {
        //const temSol = pAtual.mao.find(_ => _.nome === "Céu Limpo")
        const temChuva = pAtual.mao.find(_ => _.nome === "Chuva ácida")
        const temNevoeiro = pAtual.mao.find(_ => _.nome === "Nevoeiro")
        const temGelinho = pAtual.mao.find(_ => _.nome === "Geleira")

        if (temNevoeiro && somaCercoI > 10 && somaCerco < 5) {
            console.log(`${pAtual.nick.toUpperCase()} jogou a carta: ${temNevoeiro.nome}`)
            jogarCarta(pAtual, temNevoeiro, oponente)
        } else if (temChuva && somaMidI > 10 && somaMid < 5) {
            console.log(`${pAtual.nick.toUpperCase()} jogou a carta: ${temChuva.nome}`)
            jogarCarta(pAtual, temChuva, oponente)
        } else if (temGelinho && somaFrontI > 10 && somaFront < 5) {
            console.log(`${pAtual.nick.toUpperCase()} jogou a carta: ${temGelinho.nome}`)
            jogarCarta(pAtual, temGelinho, oponente)
        } else {
            console.log(
                `${pAtual.nick.toUpperCase()} jogou a carta: ${cartaMaisForte.nome} com: ${cartaMaisForte.forca} de força`
            )
            jogarCarta(pAtual, cartaMaisForte, oponente)
        }
    } else {
        console.log(
            `${pAtual.nick.toUpperCase()} jogou a carta: ${cartaMaisForte.nome} com: ${cartaMaisForte.forca} de força`
        )
        jogarCarta(pAtual, cartaMaisForte, oponente)
    }

    return false
}
