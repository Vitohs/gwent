import { sorteado } from "../../utilities/helpers/sortear-carta.helper.js"
import { Jogador } from "../../utilities/interfaces/jogador.interface.js"

export function criarJogador(nick: string): Jogador {
    return {
        nick: nick,
        tabuleiro: {
            Front: [],
            MidRange: [],
            Cerco: [],
            climaCerco: false,
            climaFront: false,
            climaMid: false
        },
        mao: sorteado()
    }
}
