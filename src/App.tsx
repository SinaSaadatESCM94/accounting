import { AlertProvider } from "@context";
import "./App.scss";

function App() {
  return (
    <AlertProvider>
      <div className="w-full h-screen flex items-center justify-center">
        احراز هویت
      </div>
    </AlertProvider>
  );
}

export default App;
