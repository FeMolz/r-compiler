from sly import Parser

from .lexer import RLexer


class RParser(Parser):
    debugfile = 'parser.out'
    tokens = RLexer.tokens

    @_('statement_list')
    def program(self, p):
        return {'type': 'Program', 'body': p.statement_list}

    @_('statements')
    def statement_list(self, p):
        return p.statements

    @_('')
    def statement_list(self, p):
        return []

    @_('statements statement')
    def statements(self, p):
        p.statements.append(p.statement)
        return p.statements

    @_('statement')
    def statements(self, p):
        return [p.statement]

    @_('PRINT LPAREN expression RPAREN')
    def statement(self, p):
        return {'type': 'PrintStatement', 'expression': p.expression}

    @_('CAT LPAREN expression RPAREN')
    def statement(self, p):
        return {'type': 'CatStatement', 'expression': p.expression}

    @_('IF LPAREN expression OPERATOR expression RPAREN block')
    def statement(self, p):
        return {
            'type': 'IfStatement',
            'condition': {
                'left': p.expression0,
                'operator': p.OPERATOR,
                'right': p.expression1,
            },
            'body': p.block,
        }

    @_('FOR LPAREN IDENTIFIER IN expression RANGE expression RPAREN block')
    def statement(self, p):
        return {
            'type': 'ForStatement',
            'iterator': p.IDENTIFIER,
            'range': {'start': p.expression0, 'end': p.expression1},
            'body': p.block,
        }

    @_('IDENTIFIER ASSIGN expression')
    def statement(self, p):
        return {
            'type': 'AssignmentStatement',
            'identifier': p.IDENTIFIER,
            'expression': p.expression,
        }

    @_('NUMBER')
    def expression(self, p):
        return {'type': 'Literal', 'value': p.NUMBER, 'dataType': 'NUMBER'}

    @_('STRING')
    def expression(self, p):
        return {'type': 'Literal', 'value': p.STRING, 'dataType': 'STRING'}

    @_('IDENTIFIER')
    def expression(self, p):
        return {'type': 'Literal', 'value': p.IDENTIFIER, 'dataType': 'IDENTIFIER'}

    @_('LBRACE statement_list RBRACE')
    def block(self, p):
        return p.statement_list

    def error(self, token):
        if token:
            raise SyntaxError(
                f"Erro de sintaxe na linha {token.lineno}. "
                f"Token inesperado {token.type} ('{token.value}')"
            )
        raise SyntaxError('Erro de sintaxe. Fim do arquivo')
