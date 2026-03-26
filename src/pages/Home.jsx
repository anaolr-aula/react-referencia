import { useEffect, useState } from "react";
import {Card} from "../components/Card";
import MainLayout from "../layout/MainLayout";

export default function Home() {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setDados(data));
  }, []);

  return (
    <MainLayout>
    <div className="card-container">
      {dados.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  </MainLayout>
  );
}