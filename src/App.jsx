import First from './props/First';
import Second from './props/Second';
import StageMgn from './StageMgn';
import ClickEvent from './mouseEvents/ClickEvent';
import ResizeEvent from './ResizeEvent';
import FormData from './FromData';
import SampleArray from './SampleArray';
function App() {
    
    const user = {
        name: "Anudeep",
        age: 25,
        email: "test@gmail.com"
    };

  return (
    <>
      <First userData = {user}/>
      <Second name = "John"/>
      <StageMgn />
      <ClickEvent />
      <ResizeEvent />
      <FormData />
      <SampleArray />
    </>
  );
}

export default App;