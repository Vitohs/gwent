import { Deck } from "../types/gwent.types.js"
import { Tabuleiro } from "./tabuleiro.interface.js"

export interface Jogador {
    nick: string
    tabuleiro: Tabuleiro
    mao: Deck
    passou?: boolean
}
