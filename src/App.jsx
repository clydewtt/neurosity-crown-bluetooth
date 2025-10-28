import { useNeurosity } from './hooks/useNeurosity'
import { Connection } from './components/Connection'
import { BrainData } from './components/BrainData'
import './App.css'

function App() {
  const { neurosity, status, user, error, login, logout } = useNeurosity();
  const isConnected = status === 'connected';

  return (
    <div className="app">
      <header className="app-header">
        <h1>🧠 Neurosity Crown Dashboard</h1>
        <p>Real-time brain data visualization</p>
      </header>
      
      <main className="app-main">
        <Connection 
          status={status}
          error={error}
          onLogin={login}
          onLogout={logout}
          user={user}
          neurosity={neurosity}
        />
        
        <BrainData 
          neurosity={neurosity}
          isConnected={isConnected}
        />
      </main>
    </div>
  )
}

export default App
