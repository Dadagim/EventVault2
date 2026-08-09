import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {AuthContextProvider} from './hooks/useAuth.jsx'
import App from './App.jsx'
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
          <AuthContextProvider>
              <App />
          </AuthContextProvider>
      </QueryClientProvider>
  </StrictMode>,
)
