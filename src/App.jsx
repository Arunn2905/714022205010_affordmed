import { ThemeProvider, CssBaseline, AppBar, Toolbar, Typography, Button, Container } from '@mui/material'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import theme from './theme'
import ShortenerPage from './pages.ShortenerPage'
import StatsPage from './pages.StatsPage'
import RedirectPage from './pages.RedirectPage'
import { logger } from './services.logger'

export default function App() {
  // Log app start event
  logger.info('app_started', { href: window.location.href })

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>URL Shortener</Typography>
            <Button color="inherit" component={Link} to="/">Shorten</Button>
            <Button color="inherit" component={Link} to="/stats">Statistics</Button>
          </Toolbar>
        </AppBar>
        <Container maxWidth="lg">
          <Routes>
            <Route path="/" element={<ShortenerPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/:code" element={<RedirectPage />} />
          </Routes>
        </Container>
      </BrowserRouter>
    </ThemeProvider>
  )
}