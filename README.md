# Compiler

Compilador de uma linguagem no estilo R. Lê um programa de exemplo, gera os tokens e monta a árvore sintática (atribuição com `<-`, `print`, `cat`, `if` e `for`).

Há duas versões equivalentes:

- `r-compiler-js`: lexer e parser escritos à mão, em JavaScript.
- `r-compiler-py`: a mesma linguagem, com a biblioteca [Sly](https://sly.readthedocs.io/).

Cada versão tem a pasta `examples` com vários programas. `main.js` e `main.py` importam esses exemplos, validam a sintaxe e executam. `print` e `cat` escrevem no console.

## JavaScript

Requer Node.js.

```powershell
cd r-compiler-js
node main.js
```

## Python

Requer Python 3.

```powershell
cd r-compiler-py
py -3 -m pip install -r requirements.txt
py -3 main.py
```
