import { useEffect, useState } from "react";
import Marca from "../components/Marca/Marca";


export default function Home() {
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setCarregando(false),1000);
        return () => clearTimeout(timer);
    },[]);
    return (
        <section>
            <h2>PARCEIROS</h2>
            {carregando ? (<p>carregando</p> ): (<Marca/>)}

        
        </section>
       
    )
   
  }
  