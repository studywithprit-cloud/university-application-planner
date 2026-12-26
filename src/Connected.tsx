import App from './App';
import { AuthProvider } from './contexts/AuthContext';

export default function Connected() {
  return <AuthProvider><App /></AuthProvider>;
}
