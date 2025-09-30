import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TaskList from './ui/pages/TaskList';
import TaskForm from './ui/pages/TaskForm';
import Header from './ui/components/common/Header';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<TaskList />} />
            <Route path="/create" element={<TaskForm />} />
            <Route path="/edit/:id" element={<TaskForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;