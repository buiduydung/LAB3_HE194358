import ThemeProvider from "./context/ThemeProvider";
import StudentManagement from "./components/StudentManagement";

function App() {
  return (
    <ThemeProvider>
      <StudentManagement />
    </ThemeProvider>
  );
}

export default App;
