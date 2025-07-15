import { AlertProvider } from "@context";
import { Layout } from "@router";
import "./App.scss";

function App() {
  return (
    <AlertProvider>
      <Layout />
    </AlertProvider>
  );
}

export default App;
