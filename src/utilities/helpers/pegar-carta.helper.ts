import { cartasDisponiveis } from "../../data/cartas.js"
import { Carta } from "../interfaces/carta.interface.js"

export function pegarCarta(): Carta {
    const index = Math.floor(Math.random() * cartasDisponiveis.length)
    return cartasDisponiveis[index]
}
