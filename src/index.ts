import { criarJogador } from "./game/rules/create-match.rule.js"
import { jogar } from "./game/rules/jogar-rules.js"
import { pegarCarta } from "./utilities/helpers/pegar-carta.helper.js"
import { sorteado } from "./utilities/helpers/sortear-carta.helper.js"

pegarCarta()

sorteado()

const vitor = criarJogador("vivi")
const alan = criarJogador("branca")

jogar(vitor, alan)
