import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { MantineProvider } from '@mantine/core'
import { theme } from './theme';
import '@mantine/core/styles.css'

import App from './App.jsx'

ReactDOM.createRoot(
  document.getElementById('root')
).render(
  <MantineProvider theme={theme}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </MantineProvider>
)