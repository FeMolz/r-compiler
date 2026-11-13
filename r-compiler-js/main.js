import { lexer } from './core/lexer.js';
import { Parser } from './core/parser.js';
import { execute } from './core/interpreter.js';
import { example as programa } from './examples/programa.js';
import { example as atribuicao } from './examples/atribuicao.js';
import { example as cat } from './examples/cat.js';
import { example as comparacoes } from './examples/comparacoes.js';
import { example as invalido } from './examples/invalido.js';

const examples = [programa, atribuicao, cat, comparacoes, invalido];

for (const [index, example] of examples.entries()) {
    if (index > 0) console.log('');
    console.log(`=== ${example.name} ===`);
    try {
        const tokens = lexer(example.source);
        const ast = new Parser(tokens).parse();
        execute(ast);
    } catch (error) {
        console.error(`Erro: ${error.message}`);
    }
}
