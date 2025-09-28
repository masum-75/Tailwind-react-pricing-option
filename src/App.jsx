import { Suspense } from "react";
import DaisyNav from "./components/DaisyUiNav/DaisyNav";
import NavBar from "./components/NavBar/NavBar";
import PricingOptions from "./components/pricingOptions/PricingOptions";


const pricingPromise = fetch("pricingData.json")
.then (res=>res.json())

function App() {
  return (
    <>
      <header>
        <NavBar></NavBar>
        {/* <DaisyNav></DaisyNav> */}
      </header>
      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
           <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>
       
      </main>
      <footer></footer>
    </>
  );
}

export default App;
