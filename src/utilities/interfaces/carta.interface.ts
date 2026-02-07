import { Fileira, Habilidades, TipoUnidade } from "../types/gwent.types.js"

export interface Carta {
    nome: string
    descricao: string
    forca: number
    isHeroi: boolean
    habilidade?: Habilidades
    tipoUnidade: TipoUnidade
    fileiraFixa: Fileira
}
