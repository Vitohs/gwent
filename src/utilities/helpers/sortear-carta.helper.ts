import { Deck } from "../types/gwent.types.js"
import { pegarCarta } from "./pegar-carta.helper.js"

export function sorteado(): Deck {
    return [pegarCarta(), pegarCarta(), pegarCarta()]
}
