import json

from core.lexer import RLexer
from core.parser import RParser

r_code = """
  x <- 10
  print("Testando modulos")

  for (i in 1:5) {
    if (i > 2) {
      print(i)
    }
  }
"""


def main():
    try:
        sly_tokens = list(RLexer().tokenize(r_code))
        tokens = [
            {'type': token.type, 'value': token.value}
            for token in sly_tokens
        ]
        print('=== TOKENS GERADOS ===')
        print(json.dumps(tokens, indent=2, ensure_ascii=False))

        ast = RParser().parse(iter(sly_tokens))
        print('\n=== AST ===')
        print(json.dumps(ast, indent=2, ensure_ascii=False))
    except (TypeError, SyntaxError) as error:
        print(f'\nErro: {error}')


if __name__ == '__main__':
    main()
