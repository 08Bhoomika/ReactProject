// functional component
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Homeclass from "./Classcomponents/Homeclass";
import Contactclass from"./Classcomponents/Contactclass";
import Greeting from "./Greeting";

function App() {
  let name = "Bhoomi";
  let age = 21;
  return(
    <>
    <h1>Hello Everyone!</h1>
    <h3>Welcome to react!!!</h3>
    <Home />
    <Homeclass/>
    <About />
    <Contactclass />
    <Contact />
    <Greeting fn={name} age={age}/>
    </>
  );
}

export default App;