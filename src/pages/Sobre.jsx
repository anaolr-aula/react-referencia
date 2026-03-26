import MainLayout from "../layout/MainLayout";

export default function Sobre() {
  return (
    <MainLayout>
      <div className="sobre-container">
        <section className="sobre-texto">
          <h1>Sobre a Empresa</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Vestibulum in neque et nisl.
          </p>
        </section>

        <section className="missao-visao-valores">
          <div className="card-mvv">
            <h2>Missão</h2>
            <p>Nossa missão é entregar qualidade e inovação.</p>
          </div>
          <div className="card-mvv">
            <h2>Visão</h2>
            <p>Ser referência no mercado nacional e internacional.</p>
          </div>
          <div className="card-mvv">
            <h2>Valores</h2>
            <p>Transparência, ética, compromisso e criatividade.</p>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}