import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import "./home.css";

export default function Home() {
  return (
    <div className="cont">
           <div className="navbar">
        <a href="/">Home</a>
        <a href="/menu">Sobre</a>
        <a href="/meusPlanos">Meus Planos</a>
        </div>
      <h1>Minhas férias</h1>
      <img src="https://i.pinimg.com/736x/41/b9/e2/41b9e25f858249728b1966bf9a3d3f4c.jpg" alt="" />
      <p> Nas minhas férias eu fui para a praia e passei o natal lá</p>
      <p>joguei muito vôlei e me diverti bastante também  </p>
      <p> ajudei minha tia na mudança e visitei meus primos </p>

    </div>
  )
}