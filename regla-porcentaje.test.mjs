import test from 'node:test';
import assert from 'node:assert/strict';

function calcularPorcentajeHoras(minutosUsados, horasPresupuesto) {
  if (!horasPresupuesto || horasPresupuesto <= 0) return 0;
  return Math.round(((minutosUsados / 60) / horasPresupuesto) * 100);
}

test('calcula correctamente el porcentaje de horas usadas en un proyecto', () => {
  assert.equal(calcularPorcentajeHoras(180, 6), 50);
  assert.equal(calcularPorcentajeHoras(230, 6), 64);
  assert.equal(calcularPorcentajeHoras(0, 8), 0);
});