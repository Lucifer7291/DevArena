import AppRoutes from "./routes/AppRoutes";
import CursorGlow from "./components/ui/CursorGlow";

function App() {
  return (
    <div className="min-h-screen bg-main text-main">
      <CursorGlow />
      <AppRoutes />
    </div>
  );
}

export default App;