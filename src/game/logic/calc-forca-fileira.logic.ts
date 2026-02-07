import { Carta } from "../../utilities/interfaces/carta.interface.js"
import { Jogador } from "../../utilities/interfaces/jogador.interface.js"
import { Fileira } from "../../utilities/types/gwent.types.js"

export function calcFileira(jogador: Jogador, fileira: Fileira) {
    let cartas: Carta[]
    let clima: boolean = false

    if (fileira === "Front") {
        cartas = jogador.tabuleiro.Front
        clima = jogador.tabuleiro.climaFront
    } else if (fileira === "Mid-Range") {
        cartas = jogador.tabuleiro.MidRange
        clima = jogador.tabuleiro.climaMid
    } else {
        cartas = jogador.tabuleiro.Cerco
        clima = jogador.tabuleiro.climaCerco
    }

    let soma = 0
    cartas.forEach(carta => {
        if (clima && !carta.isHeroi) {
            soma += 1
        } else {
            soma += carta.forca
        }
    })
    return soma
}
