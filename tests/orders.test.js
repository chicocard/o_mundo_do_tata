import { describe, it, expect } from 'vitest';
import { isValidStatusTransition, VALID_STATUS_SEQUENCE } from '../server/index.js';

describe('Validação da Sequência de Status dos Pedidos', () => {
  it('Deve respeitar estritamente a ordem: recebido -> em separacao -> despachado -> entregue', () => {
    // Transições válidas de 1 em 1 passo
    expect(isValidStatusTransition('recebido', 'em separacao')).toBe(true);
    expect(isValidStatusTransition('em separacao', 'despachado')).toBe(true);
    expect(isValidStatusTransition('despachado', 'entregue')).toBe(true);
  });

  it('Deve rejeitar pulo de etapas (ex: recebido direto para entregue)', () => {
    expect(isValidStatusTransition('recebido', 'despachado')).toBe(false);
    expect(isValidStatusTransition('recebido', 'entregue')).toBe(false);
    expect(isValidStatusTransition('em separacao', 'entregue')).toBe(false);
  });

  it('Deve rejeitar retorno para status anteriores (ex: entregue para recebido)', () => {
    expect(isValidStatusTransition('entregue', 'recebido')).toBe(false);
    expect(isValidStatusTransition('despachado', 'em separacao')).toBe(false);
    expect(isValidStatusTransition('em separacao', 'recebido')).toBe(false);
  });

  it('Deve rejeitar status desconhecidos', () => {
    expect(isValidStatusTransition('recebido', 'cancelado_magicamente')).toBe(false);
    expect(isValidStatusTransition('invalido', 'entregue')).toBe(false);
  });
});
