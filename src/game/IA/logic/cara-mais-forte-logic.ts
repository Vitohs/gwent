import { Carta } from "../../../utilities/interfaces/carta.interface.js"
import { Jogador } from "../../../utilities/interfaces/jogador.interface.js"

export function maisForte(jogador: Jogador): Carta {
    const melhorCarta = jogador.mao.sort((a, b) => b.forca - a.forca)
    return melhorCarta[0]
}
