import { lexer } from './core/lexer.js';
import { Parser } from './core/parser.js';

const rCode = `
  x <- 10
  print("Testando modulos")
  
  for (i in 1:5) {
    if (i > 2) {
      print(i)
    }
  }
`;

try {
  const tokens = lexer(rCode);
  console.log("=== TOKENS GERADOS ===");
  console.log(tokens);

  const parser = new Parser(tokens);
  const ast = parser.parse();
  console.log("\n=== AST ===");
  console.log(JSON.stringify(ast, null, 2));
  
} catch (e) {
  console.error("\nErro:", e.message);
}