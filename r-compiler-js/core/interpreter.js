export function execute(ast) {
    const env = {};
    for (const statement of ast.body) {
        executeStatement(statement, env);
    }
}

function executeStatement(statement, env) {
    if (statement.type === 'AssignmentStatement') {
        env[statement.identifier] = evaluate(statement.expression, env);
        return;
    }

    if (statement.type === 'PrintStatement' || statement.type === 'CatStatement') {
        console.log(evaluate(statement.expression, env));
        return;
    }

    if (statement.type === 'IfStatement') {
        if (compare(statement.condition, env)) {
            for (const item of statement.body) {
                executeStatement(item, env);
            }
        }
        return;
    }

    if (statement.type === 'ForStatement') {
        const start = evaluate(statement.range.start, env);
        const end = evaluate(statement.range.end, env);
        if (!Number.isInteger(start) || !Number.isInteger(end)) {
            throw new Error('O intervalo do for precisa de números inteiros');
        }
        const step = start <= end ? 1 : -1;
        for (let value = start; step > 0 ? value <= end : value >= end; value += step) {
            env[statement.iterator] = value;
            for (const item of statement.body) {
                executeStatement(item, env);
            }
        }
        return;
    }

    throw new Error(`Instrução desconhecida: ${statement.type}`);
}

function evaluate(expression, env) {
    if (expression.type !== 'Literal') {
        throw new Error('Expressão inválida');
    }
    if (expression.dataType === 'IDENTIFIER') {
        if (!Object.prototype.hasOwnProperty.call(env, expression.value)) {
            throw new Error(`Variável não definida: ${expression.value}`);
        }
        return env[expression.value];
    }
    return expression.value;
}

function compare(condition, env) {
    const left = evaluate(condition.left, env);
    const right = evaluate(condition.right, env);
    switch (condition.operator) {
        case '>': return left > right;
        case '<': return left < right;
        case '>=': return left >= right;
        case '<=': return left <= right;
        case '==':
        case '=': return left === right;
        default: throw new Error(`Operador inválido: ${condition.operator}`);
    }
}
