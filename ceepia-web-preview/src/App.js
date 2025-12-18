import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Paper, 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton,
  BottomNavigation,
  BottomNavigationAction
} from '@mui/material';
import {
  Dashboard,
  People,
  Inventory,
  ShoppingCart,
  AccountCircle
} from '@mui/icons-material';

// Import screens
import DashboardScreen from './screens/DashboardScreen';
import CustomersScreen from './screens/CustomersScreen';
import ProductsScreen from './screens/ProductsScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';

const screens = {
  0: DashboardScreen,
  1: CustomersScreen,
  2: ProductsScreen,
  3: OrdersScreen,
  4: ProfileScreen
};

const screenTitles = {
  0: 'Tableau de Bord',
  1: 'Clients',
  2: 'Produits',
  3: 'Commandes',
  4: 'Profil'
};

function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  
  const CurrentScreenComponent = screens[currentScreen];

  return (
    <Box sx={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      maxWidth: '390px',
      margin: '0 auto',
      boxShadow: '0 0 20px rgba(0,0,0,0.1)',
      backgroundColor: '#fff'
    }}>
      {/* App Bar */}
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {screenTitles[currentScreen]}
          </Typography>
          <IconButton color="inherit">
            <AccountCircle />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box sx={{ 
        flex: 1, 
        overflow: 'auto',
        backgroundColor: '#f8f4f0',
        pb: 7
      }}>
        <Container maxWidth="sm" sx={{ py: 2, px: 2 }}>
          <CurrentScreenComponent />
        </Container>
      </Box>

      {/* Bottom Navigation */}
      <Paper sx={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '390px' }} elevation={3}>
        <BottomNavigation
          value={currentScreen}
          onChange={(event, newValue) => {
            setCurrentScreen(newValue);
          }}
          showLabels
        >
          <BottomNavigationAction label="Accueil" icon={<Dashboard />} />
          <BottomNavigationAction label="Clients" icon={<People />} />
          <BottomNavigationAction label="Produits" icon={<Inventory />} />
          <BottomNavigationAction label="Commandes" icon={<ShoppingCart />} />
          <BottomNavigationAction label="Profil" icon={<AccountCircle />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}

export default App;