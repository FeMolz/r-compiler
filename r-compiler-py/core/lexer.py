from sly import Lexer


class RLexer(Lexer):
    tokens = {
        IDENTIFIER, NUMBER, STRING,
        ASSIGN, OPERATOR, RANGE,
        IF, FOR, IN, PRINT, CAT,
        LPAREN, RPAREN, LBRACE, RBRACE,
    }

    ignore = ' \t\r'

    # Atribuição precisa vir antes dos operadores que começam com "<".
    ASSIGN = r'<-'
    OPERATOR = r'<=|>=|==|<|>|='
    RANGE = r':'
    LPAREN = r'\('
    RPAREN = r'\)'
    LBRACE = r'\{'
    RBRACE = r'\}'

    @_(r'\d+')
    def NUMBER(self, t):
        t.value = int(t.value)
        return t

    @_(r'"[^"]*"|\'[^\']*\'')
    def STRING(self, t):
        t.value = t.value[1:-1]
        return t

    IDENTIFIER = r'[a-zA-Z_][a-zA-Z0-9_]*'
    IDENTIFIER['if'] = IF
    IDENTIFIER['for'] = FOR
    IDENTIFIER['in'] = IN
    IDENTIFIER['print'] = PRINT
    IDENTIFIER['cat'] = CAT

    @_(r'\n+')
    def ignore_newline(self, t):
        self.lineno += len(t.value)

    def error(self, t):
        raise TypeError(f'Caractere não reconhecido: {t.value[0]}')
