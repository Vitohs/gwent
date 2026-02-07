import { Carta } from "./carta.interface.js"

export interface Tabuleiro {
    Front: Carta[]
    MidRange: Carta[]
    Cerco: Carta[]
    climaFront: boolean
    climaMid: boolean
    climaCerco: boolean
}
