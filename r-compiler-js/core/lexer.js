export function lexer(input) {
    let current = 0;
    const tokens = [];

    while (current < input.length) {
        let char = input[current];

        if (/\s/.test(char)) {
          current++;
          continue;
        }

        // conferir operador de atribuição
        if (char == '<' && input[current + 1] === '-') { 
            tokens.push({ type: 'ASSIGN', value: '<-' });
            current += 2;
            continue;
        }

        if (/[<>=]/.test(char)) {
            if (input[current + 1] === '=') {
                tokens.push({ type: 'OPERATOR', value: char + '=' });
                current += 2;
                continue;
            }

            tokens.push({ type: 'OPERATOR', value: char });
            current++;
            continue;
        }

        if (char === ':') {
            tokens.push({ type: 'RANGE', value: ':' });
            current++;
            continue;
        }

        if (/[(){}]/.test(char)) {
            tokens.push({ type: 'PUNCTUATION', value: char });
            current++;
            continue;
        }

        if (/[0-9]/.test(char)) {
            let value = '';
            while (current < input.length && /[0-9]/.test(input[current])) {
                value += input[current];
                current++;
            }
            tokens.push({ type: 'NUMBER', value: Number(value) });
            continue;
        }

        if (char === '"' || char === "'") {
            let quote = char;
            let value = '';
            char = input[++current];
            while (char !== quote && current < input.length) {
                value += char;
                char = input[++current];
            }
            current++;
            tokens.push({ type: 'STRING', value });
            continue;
        }

        if (/[a-zA-Z_]/.test(char)) {
            let value = '';
            while (current < input.length && /[a-zA-Z0-9_]/.test(input[current])) {
                value += input[current];
                current++;
            }

            if (['if', 'for', 'in', 'print', 'cat'].includes(value)) {
                tokens.push({ type: 'KEYWORD', value });
            } else {
                tokens.push({ type: 'IDENTIFIER', value });
            }
            continue;
        }

        throw new TypeError(`Caractere não reconhecido: ${char}`);
    }

    return tokens;
}