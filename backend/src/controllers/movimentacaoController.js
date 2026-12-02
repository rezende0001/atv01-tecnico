import * as service from '../services/movimentacaoService.js';

export async function listar(req, res) {
  res.json(await service.listar());
}

export async function registrar(req, res) {
  res.status(201).json(await service.registrar(req.body));
}
