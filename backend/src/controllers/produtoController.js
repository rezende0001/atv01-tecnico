import * as service from '../services/produtoService.js';

export async function listar(req, res) {
  res.json(await service.listar(req.query.busca));
}

export async function buscarPorId(req, res) {
  res.json(await service.buscarPorId(req.params.id));
}

export async function criar(req, res) {
  res.status(201).json(await service.criar(req.body));
}

export async function atualizar(req, res) {
  res.json(await service.atualizar(req.params.id, req.body));
}

export async function excluir(req, res) {
  await service.excluir(req.params.id);
  res.status(204).end();
}
