import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import "./meusPlanos.css";
export default function MeusPlanos(){
    return(
<div className="cont">
     <div className="navbar">
        <a href="/">Home</a>
        <a href="/menu">Sobre</a>
        <a href="/meusPlanos">Meus Planos</a>
        </div>
    <h1>Meus planos</h1>
    <img src="https://i.pinimg.com/control1/736x/89/7c/85/897c85756b962c71b04d285e81947a52.jpg" alt="" />
      <p> Pretendo me formar e ingressar na faculdade</p>
      <p>de jogos digitais, aprendendo sobre animações</p>
      <p> 2D e 3D</p>
         
       
</div>

    );
}