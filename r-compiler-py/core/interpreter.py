def execute(ast):
    env = {}
    for statement in ast['body']:
        execute_statement(statement, env)


def execute_statement(statement, env):
    kind = statement['type']

    if kind == 'AssignmentStatement':
        env[statement['identifier']] = evaluate(statement['expression'], env)
        return

    if kind in ('PrintStatement', 'CatStatement'):
        print(evaluate(statement['expression'], env))
        return

    if kind == 'IfStatement':
        if compare(statement['condition'], env):
            for item in statement['body']:
                execute_statement(item, env)
        return

    if kind == 'ForStatement':
        start = evaluate(statement['range']['start'], env)
        end = evaluate(statement['range']['end'], env)
        if not isinstance(start, int) or not isinstance(end, int):
            raise ValueError('O intervalo do for precisa de números inteiros')
        step = 1 if start <= end else -1
        for value in range(start, end + step, step):
            env[statement['iterator']] = value
            for item in statement['body']:
                execute_statement(item, env)
        return

    raise RuntimeError(f'Instrução desconhecida: {kind}')


def evaluate(expression, env):
    if expression['type'] != 'Literal':
        raise ValueError('Expressão inválida')
    if expression['dataType'] == 'IDENTIFIER':
        name = expression['value']
        if name not in env:
            raise ValueError(f'Variável não definida: {name}')
        return env[name]
    return expression['value']


def compare(condition, env):
    left = evaluate(condition['left'], env)
    right = evaluate(condition['right'], env)
    operator = condition['operator']
    if operator == '>':
        return left > right
    if operator == '<':
        return left < right
    if operator == '>=':
        return left >= right
    if operator == '<=':
        return left <= right
    if operator in ('==', '='):
        return left == right
    raise ValueError(f'Operador inválido: {operator}')
