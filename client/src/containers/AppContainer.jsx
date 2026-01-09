export default function AppContainer({ children }) {
  return (
    <div className="App">
      <div className="container-fluid">{children}</div>
    </div>
  );
}
