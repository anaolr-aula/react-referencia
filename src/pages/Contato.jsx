import MainLayout from "../layout/MainLayout";

export default function Contato() {
  return (
    <MainLayout>
      <div className="contato-container">
        <h1>Fale Conosco</h1>
        <form className="contato-form">
          <label htmlFor="nome">Nome:</label>
          <input id="nome" type="text" placeholder="Digite seu nome" />

          <label htmlFor="email">Email:</label>
          <input id="email" type="email" placeholder="Digite seu email" />

          <label htmlFor="mensagem">Mensagem:</label>
          <textarea id="mensagem" placeholder="Escreva sua mensagem"></textarea>

          <button type="submit">Enviar</button>
        </form>
      </div>
    </MainLayout>
  );
}