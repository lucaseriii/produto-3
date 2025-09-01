import { useState } from "react";
import adidas from '../../assets/adidas.png'
import asecs from '../../assets/asecs.png'
import fila from '../../assets/fila.png'
import nike from '../../assets/nike.png'
import "./marca.css";

export default function Marca() {

  const [produtos] = useState([
    { id: 1, nome: "Adidas",img: adidas },
    { id: 2, nome: "Asecs",  img: asecs },
    { id: 3, nome: "Fila",  img: fila },
    { id: 4, nome: "Nike",   img: nike }
  ]);

  return (
    <div className="grid">
      {produtos.map((p) => (
        <article className="card" key={p.id}>
          <img src={p.img} alt={p.nome} />
          <h3>{p.nome}</h3>
          
        </article>
      ))}
    </div>
  );
}
