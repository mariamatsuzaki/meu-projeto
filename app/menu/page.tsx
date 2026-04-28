import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import "./menu.css";

export default function Menu(){
    return(
      
     <div className="cont">
        <div className="navbar">
        <a href="/">Home</a>
        <a href="/menu">Sobre</a>
        <a href="/meusPlanos">Meus Planos</a>
        </div>
      <h1>Sobre</h1>
      <img src="https://i.pinimg.com/736x/35/0d/5a/350d5a6cbe2e4fdf0de966952f50a66b.jpg" alt="" />
      <p> Para mais informações:</p>
  
  
      </div>
    )
}