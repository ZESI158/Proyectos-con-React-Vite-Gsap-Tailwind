// Cargamos utilidades para hacer uso del useRef que es clave cuando queremos cargar objetos y luego usarlos o llenarlos como en formuladores vacios o cosas por el estilo

import { useEffect, useRef } from "react";
import {gsap} from "gsap";

function App(){
  const ball = useRef();
  const shadow = useRef();

  // el useEffect nos permite hacer la actualizacion del componente de manera dinamica  y mas limpia agregando cosas como efectos o componentes
  useEffect(()=>{

    // Animaciones con gsap sensillas pero atractivas dependiendo de lo que queramos podemos hacer uso del to que indica que da desde ese punto a lo que le digamos con un repet infinito esto no va a parar haciendo un efecto limpio
    gsap.to(ball.current,{
      y:-120,
      duration:0.6,
      repeat:-1,
      yoyo:true,
      ease: "power2.inOut"
    })

    gsap.to(shadow.current,{
      scale:0.3,
      opacity:0.2,
      duration:0.6,
      repeat:-1,
      yoyo:true,
      ease:"power2.inOut"
    })

  })
  
  return(
    // cargamos los objetos con sus respectivos estilos y animaciones
    <main className="min-h-screen bg-gradient-to-b from-sky-100 to-sky-200 flex flex-col items-center justify-end pb-20">
      {/* usamos los corchetes para hacer referencia al uso del useRef que ya tenemos creado en este caso con ref hacemos la referencia concreta para el objeto */}
      {}
      <div
      ref={ball}
      className="w-24 h-24 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full shadow-xl"
      />

      {}
      <div
      ref={shadow}
      className="w-24 h-6 bg-black/30 rounded-full blur-md mt-4"
      />
      

    </main>
  );
}
export default App()
