import { useAuth } from './contexts/AuthContext';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Loader } from './components/ui/Loader';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loader size="lg" text="Loading TaskFlow..." />
      </div>
    );
  }

  return user ? <Dashboard /> : <Auth />;
}

export default App;
