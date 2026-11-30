import assert from "node:assert/strict";
import {
  calcularJuros,
  formatarReal,
  OPCOES_JUROS,
  parseValorMonetario,
} from "../src/utils/juros.ts";

assert.equal(OPCOES_JUROS.length, 5);
assert.equal(parseValorMonetario("150,50"), 150.5);
assert.equal(parseValorMonetario("R$ 200"), 200);
assert.ok(Number.isNaN(parseValorMonetario("")));
assert.ok(Number.isNaN(parseValorMonetario("-10")));

// Melhor amigo (0%)
assert.equal(calcularJuros(100, 0, false).valorFinal, 100);

// Amigo (5%) sem e com arredondamento
assert.equal(calcularJuros(105, 5, false).valorFinal, 110.25);
assert.equal(calcularJuros(105, 5, true).valorFinal, 111);

// Colega (10%) e Desconhecido (25%)
assert.equal(calcularJuros(200, 10, false).valorFinal, 220);
assert.equal(calcularJuros(200, 25, false).valorFinal, 250);

// Formatação BRL
assert.equal(formatarReal(0), "R$ 0,00");
assert.equal(formatarReal(1250.5), "R$ 1.250,50");

console.log("Todos os testes da Calculadora de Juros passaram com sucesso!");
