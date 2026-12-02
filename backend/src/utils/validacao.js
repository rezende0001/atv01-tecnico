import AppError from './AppError.js';

export function obrigatorio(dados, campos) {
  const faltando = campos.filter((c) => dados[c] === undefined || dados[c] === null || String(dados[c]).trim() === '');
  if (faltando.length) throw new AppError(`Campos obrigatórios: ${faltando.join(', ')}.`);
}

export function inteiroNaoNegativo(valor, campo) {
  const n = Number(valor);
  if (!Number.isInteger(n) || n < 0) throw new AppError(`O campo ${campo} deve ser um número inteiro maior ou igual a zero.`);
  return n;
}

export function numeroNaoNegativo(valor, campo) {
  const n = Number(valor);
  if (Number.isNaN(n) || n < 0) throw new AppError(`O campo ${campo} deve ser um número maior ou igual a zero.`);
  return n;
}

export function idValido(valor) {
  const n = Number(valor);
  if (!Number.isInteger(n) || n <= 0) throw new AppError('ID inválido.');
  return n;
}
