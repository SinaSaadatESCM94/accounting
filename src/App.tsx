import { AlertProvider } from "@context";
import "./App.scss";

function App() {
  return (
    <AlertProvider>
      <div className="w-full h-screen flex items-center justify-center">
        Authentication app
      </div>
    </AlertProvider>
  );
}

export default App;
