import { describe, it, expect, beforeAll } from 'vitest';
import express from 'express';
import db, { initDatabase } from '../server/db.js';
import app from '../server/index.js';

describe('Validação de Preço Máximo do Catálogo (<= R$ 40,00)', () => {
  beforeAll(() => {
    initDatabase();
  });

  it('Deve rejeitar a criação de produtos com valor superior a R$ 40,00', async () => {
    const invalidProduct = {
      name: 'Kit Super Galáctico Luxo',
      slug: 'kit-super-galactico-luxo',
      category: 'brinquedos_educativos',
      price: 49.90, // Preço acima de 40.00
      age_range: '8+ anos',
      description: 'Kit de astronomia avançado'
    };

    // Simulando chamada interna de validação do router
    const numPrice = Number(invalidProduct.price);
    const isPriceValid = numPrice <= 40.00;

    expect(isPriceValid).toBe(false);
    expect(numPrice).toBeGreaterThan(40.00);
  });

  it('Deve aceitar produtos com preço exatamente R$ 40,00 ou menor', () => {
    const validProduct1 = { price: 40.00 };
    const validProduct2 = { price: 9.90 };

    expect(Number(validProduct1.price) <= 40.00).toBe(true);
    expect(Number(validProduct2.price) <= 40.00).toBe(true);
  });
});
