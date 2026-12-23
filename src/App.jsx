import GeneralInfo from './components/GeneralInfo.jsx'
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';

function App() {
  return (
    <>

      <div className="cvCreatorTag">
        <h2>CV Creator</h2>
      </div>

      <div className="wrapper">

        <div className="glass glassGeneral">
          <GeneralInfo/>
        </div>

        <div className="glass glassEdu">
          <Education/>
        </div>  

        <div className="glass glassExp">
          <Experience/>
        </div>   
        
      </div>
 
    </>
  );
}

export default App