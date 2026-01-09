import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import WorkerForm from "./components/WorkerForm";
import WorkersTable from "./components/WorkersTable";
import AppContainer from "./containers/AppContainer";
import LoginForm from "./components/LoginForm";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import "./App.css";
import "./rjsf-bootstrap4-fix.css";
import "../node_modules/flatpickr/dist/flatpickr.min.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginForm />,
  },
  {
    path: "/worker/:uuid?",
    element: <WorkerForm />,
  },
  {
    path: "/admin",
    element: <WorkersTable />,
  },
]);

function App() {
  return (
    <AppContainer>
      <RouterProvider router={router} />
    </AppContainer>
  );
}

export default App;
