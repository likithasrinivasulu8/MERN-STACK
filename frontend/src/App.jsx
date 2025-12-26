import { useState } from "react";
import { Welcome,Vit } from "./components/welcome.jsx";


import Prop from "./components/props.jsx";
import Count from "./components/counter.jsx"
import Fetch from "./components/useEffect.jsx";
function App() {



  return (
    <>
      <Welcome/>
        <Prop/>
        <Count/>
        <Fetch />
    </>
  );
}

export default App;
