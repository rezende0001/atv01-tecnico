import * as service from '../services/dashboardService.js';

export async function resumo(req, res) {
  res.json(await service.resumo());
}
