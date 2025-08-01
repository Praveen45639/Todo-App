import Basic from "./components/Basic";
import Props from "./components/Props";
import Count from "./components/Count";
import Toggle from "./Toggle";
import Toggle1 from "./Toggle1";
import Todo from "./components/Todo";

function App() {
  return (
    <div className="App">
      <Basic/>
      <Props name = "Praveen kumar" city = "Hyderabad"/>
      <Count/>
      <Toggle/>
      <Toggle1/>
      <Todo/>
      </div>
  );
}

export default App;
