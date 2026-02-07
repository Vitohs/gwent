import { cartasDisponiveis } from "../../../data/cartas.js"
import { Carta } from "../../../utilities/interfaces/carta.interface.js"
import { Jogador } from "../../../utilities/interfaces/jogador.interface.js"

export function jogarCarta(jogador: Jogador, carta: Carta, oponente: Jogador) {
    const index = jogador.mao.indexOf(carta)
    jogador.mao.splice(index, 1)

    const fileira = carta.fileiraFixa

    if (carta.habilidade === "Espião") {
        switch (fileira) {
            case "Mid-Range":
                oponente.tabuleiro.MidRange.push(carta)
                break
            case "Cerco":
                oponente.tabuleiro.Cerco.push(carta)
                break
            case "Front":
                oponente.tabuleiro.Front.push(carta)
                break
        }
        const cartasNormais = cartasDisponiveis.filter(
            c => c.habilidade !== "Espião" && c.habilidade !== "Clima"
        )
        const carta1 = cartasNormais[Math.floor(Math.random() * cartasNormais.length)]
        const carta2 = cartasNormais[Math.floor(Math.random() * cartasNormais.length)]
        jogador.mao.push(carta1, carta2)
    } else if (carta.habilidade === "Clima") {
        if (fileira === "Cerco") {
            jogador.tabuleiro.climaCerco = true
            oponente.tabuleiro.climaCerco = true
        } else if (fileira === "Front") {
            jogador.tabuleiro.climaFront = true
            oponente.tabuleiro.climaFront = true
        } else if (fileira === "Mid-Range") {
            jogador.tabuleiro.climaMid = true
            oponente.tabuleiro.climaMid = true
        }
    } else {
        switch (fileira) {
            case "Cerco":
                jogador.tabuleiro.Cerco.push(carta)
                break
            case "Front":
                jogador.tabuleiro.Front.push(carta)
                break
            case "Mid-Range":
                jogador.tabuleiro.MidRange.push(carta)
                break
        }
    }
}
