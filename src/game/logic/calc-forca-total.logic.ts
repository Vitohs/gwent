import { Jogador } from "../../utilities/interfaces/jogador.interface.js"
import { calcFileira } from "./calc-forca-fileira.logic.js"

export function calcForcaTotal(jogador: Jogador): number {
    return (
        calcFileira(jogador, "Front") +
        calcFileira(jogador, "Mid-Range") +
        calcFileira(jogador, "Cerco")
    )
}
