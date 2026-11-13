from core.lexer import RLexer
from core.parser import RParser
from core.interpreter import execute
from examples.programa import example as programa
from examples.atribuicao import example as atribuicao
from examples.cat import example as cat
from examples.comparacoes import example as comparacoes
from examples.invalido import example as invalido

examples = [programa, atribuicao, cat, comparacoes, invalido]


def run(example):
    print(f"=== {example['name']} ===")
    try:
        tokens = list(RLexer().tokenize(example['source']))
        ast = RParser().parse(iter(tokens))
        execute(ast)
    except (TypeError, SyntaxError, ValueError, RuntimeError) as error:
        print(f'Erro: {error}')


def main():
    for index, example in enumerate(examples):
        if index:
            print()
        run(example)


if __name__ == '__main__':
    main()
