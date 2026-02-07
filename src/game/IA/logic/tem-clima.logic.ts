import { Jogador } from "../../../utilities/interfaces/jogador.interface.js"

export function temClima(jogador: Jogador): boolean {
    const clima = jogador.mao.find(_ => _.habilidade === "Clima")

    if (clima) {
        return true
    }

    return false
}
