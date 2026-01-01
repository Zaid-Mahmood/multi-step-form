import './App.css';
import SidebarWrapper from './components/wrapper/SidebarWrapper';
import StepFormState from './context api/StepFormState';
import SideBarContent from '../src/components/SidebarContent';
function App() {
    return (
      <StepFormState>
        <SidebarWrapper >
          <SideBarContent />
        </SidebarWrapper >
      </StepFormState>
    );
  }

export default App;
