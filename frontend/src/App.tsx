import { Outlet } from "react-router";

function App() {
  return (
    <div className="min-h-screen" data-testid="app-outlet">
      <Outlet />
    </div>
  );
}

export default App;