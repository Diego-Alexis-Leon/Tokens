
import { Link } from "react-router";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      <h1>Bienvenido a la app</h1>
      <p>Por favor <Link to= "/Login">inicie sesión</Link> o <Link to= "/Register">regístrate</Link>.</p>
      <p> </p>
      
      {/* 
      <p>Inicia secion o registrate</p>
      */}
    </div>
  );
}
