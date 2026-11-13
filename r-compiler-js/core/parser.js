export class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.current = 0;
    }

    peek() {
        return this.tokens[this.current];
    }

    consume(type, value = null) {
        const token = this.peek();
        if (token && token.type === type && (!value || token.value === value)) {
            this.current++;
            return token;
        }
        throw new Error(
            `Erro de sintaxe. Esperava ${type} ${value ? `('${value}')` : ''} mas encontrou ${
                token ? `${token.type} ('${token.value}')` : 'Fim do arquivo'
            }`
        );
    }

    parse() {
        const body = [];
        while (this.current < this.tokens.length) {
            body.push(this.parseStatement());
        }
        return { type: 'Program', body };
    }

    parseStatement() {
        const token = this.peek();

        if (!token) {
            throw new Error('Instrução inválida: fim do arquivo');
        }

        if (token.type === 'KEYWORD') {
            if (token.value === 'print') return this.parsePrint();
            if (token.value === 'cat') return this.parseCat();
            if (token.value === 'if') return this.parseIf();
            if (token.value === 'for') return this.parseFor();
        }

        if (token.type === 'IDENTIFIER') {
            return this.parseAssignment();
        }

        throw new Error(`Instrução inválida começando com: ${token.value}`);
    }

    parseExpression() {
        const token = this.peek();
        if (token && (token.type === 'NUMBER' || token.type === 'STRING' || token.type === 'IDENTIFIER')) {
            this.current++;
            return { type: 'Literal', value: token.value, dataType: token.type };
        }
        throw new Error('Expressão Inválida');
    }   

    parsePrint() {
        this.consume('KEYWORD', 'print');
        this.consume('PUNCTUATION', '(');
        const expression = this.parseExpression();
        this.consume('PUNCTUATION', ')');
        return { type: 'PrintStatement', expression };
    }

    parseCat() {
        this.consume('KEYWORD', 'cat');
        this.consume('PUNCTUATION', '(');
        const expression = this.parseExpression();
        this.consume('PUNCTUATION', ')');
        return { type: 'CatStatement', expression };
    }

    parseAssignment() {
        const identifier = this.consume('IDENTIFIER');
        this.consume('ASSIGN', '<-');
        const expression = this.parseExpression();
        return {
            type: 'AssignmentStatement',
            identifier: identifier.value,
            expression
        };
    }

    parseIf() {
        this.consume('KEYWORD', 'if');
        this.consume('PUNCTUATION', '(');
        const left = this.parseExpression();
        const operator = this.consume('OPERATOR');
        const right = this.parseExpression();
        this.consume('PUNCTUATION', ')');

        const body = this.parseBlock();

        return {
            type: 'IfStatement',
            condition: { left, operator: operator.value, right },
            body
        };
    }

    parseFor() {
        this.consume('KEYWORD', 'for');
        this.consume('PUNCTUATION', '(');
        const iterator = this.consume('IDENTIFIER');
        this.consume('KEYWORD', 'in');

        const start = this.parseExpression();
        this.consume('RANGE', ':');
        const end = this.parseExpression();
        this.consume('PUNCTUATION', ')');

        const body = this.parseBlock();

        return {
            type: 'ForStatement',
            iterator: iterator.value,
            range: { start, end },
            body
        };
    }

    parseBlock() {
        this.consume('PUNCTUATION', '{');
        const body = [];
        while (this.peek() && this.peek().value !== '}') {
            body.push(this.parseStatement());
        }
        this.consume('PUNCTUATION', '}');
        return body;
    }
}