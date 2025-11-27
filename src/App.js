import React from "react";
import { Card, Container } from "react-bootstrap";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

//  Prénom ici :
const firstName = "Fadwa"; 
// const firstName = "";   // ← si vide => "Bonjour là !"

function App() {
  return (
    <Container className="mt-5">

      {/*  Carte du produit */}
      <Card style={{ width: "28rem", margin: "auto", padding: "15px" }}>
        <Image />
        <Card.Body className="text-center">
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/*  Message personnalisé */}
      <div className="text-center mt-4">
        {firstName 
          ? <h2>Bonjour, {firstName} ! </h2> 
          : <h2>Bonjour, là ! </h2>}
      </div>

      {/* Image affichée seulement si prénom fourni */}
      {firstName && (
        <div className="text-center mt-3">
          <img 
            src="https://i.pinimg.com/736x/32/7a/ed/327aed73cbf70c401092497f3d57e071.jpg"
            alt="Welcome" 
            style={{ width: "150px", borderRadius: "10px" }}
          />
        </div>
      )}

    </Container>
  );
}

export default App;
