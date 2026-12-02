// Erro com código HTTP, usado nas regras de negócio
export default class AppError extends Error {
  constructor(mensagem, status = 400) {
    super(mensagem);
    this.status = status;
  }
}
