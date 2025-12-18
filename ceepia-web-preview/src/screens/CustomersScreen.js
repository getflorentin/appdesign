import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent,
  Avatar,
  IconButton,
  Fab,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip
} from '@mui/material';
import {
  Add,
  Phone,
  Email,
  LocationOn,
  Person
} from '@mui/icons-material';

const CustomerCard = ({ customer }) => (
  <Card sx={{ mb: 2 }}>
    <CardContent sx={{ pb: '16px !important' }}>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center" flex={1}>
          <Avatar 
            sx={{ 
              bgcolor: 'primary.main', 
              mr: 2,
              width: 48,
              height: 48
            }}
          >
            {customer.name.charAt(0)}
          </Avatar>
          <Box flex={1}>
            <Typography variant="h6" fontWeight="bold">
              {customer.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {customer.company}
            </Typography>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <LocationOn sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {customer.location}
              </Typography>
            </Box>
            <Box display="flex" gap={1}>
              <Chip 
                label={customer.status} 
                size="small" 
                color={customer.status === 'Actif' ? 'success' : 'default'}
                sx={{ height: 20 }}
              />
              <Chip 
                label={`€${customer.totalOrders.toLocaleString()}`} 
                size="small" 
                color="primary"
                sx={{ height: 20 }}
              />
            </Box>
          </Box>
        </Box>
        <Box display="flex" flexDirection="column" gap={1}>
          <IconButton size="small" color="primary">
            <Phone sx={{ fontSize: 18 }} />
          </IconButton>
          <IconButton size="small" color="primary">
            <Email sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const CustomersScreen = () => {
  const customers = [
    {
      id: 1,
      name: "Château Margaux",
      company: "Bordeaux Grands Crus",
      location: "Margaux, Gironde",
      status: "Actif",
      totalOrders: 145600,
      email: "contact@chateaumargaux.fr",
      phone: "+33 5 57 88 83 83"
    },
    {
      id: 2,
      name: "Domaine Romanée-Conti",
      company: "Bourgogne Excellence",
      location: "Vosne-Romanée, Côte-d'Or",
      status: "Actif",
      totalOrders: 234500,
      email: "info@romanee-conti.fr",
      phone: "+33 3 80 62 48 80"
    },
    {
      id: 3,
      name: "Clos de Vougeot",
      company: "Traditions Bourguignonnes",
      location: "Vougeot, Côte-d'Or",
      status: "Inactif",
      totalOrders: 67800,
      email: "contact@closdevougeot.fr",
      phone: "+33 3 80 62 86 09"
    },
    {
      id: 4,
      name: "Champagne Krug",
      company: "Maison de Champagne",
      location: "Reims, Marne",
      status: "Actif",
      totalOrders: 189000,
      email: "service@krug.fr",
      phone: "+33 3 26 84 44 20"
    },
    {
      id: 5,
      name: "Domaine de la Côte",
      company: "Vignobles Modernes",
      location: "Santa Barbara, Californie",
      status: "Actif",
      totalOrders: 95400,
      email: "hello@domaindelacote.com",
      phone: "+1 805 736 6200"
    }
  ];

  return (
    <Box>
      {/* Header Stats */}
      <Card sx={{ mb: 2, bgcolor: 'secondary.main', color: 'white' }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="between">
            <Person sx={{ fontSize: 32, mr: 2 }} />
            <Box>
              <Typography variant="h5" fontWeight="bold">
                {customers.length} Clients
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {customers.filter(c => c.status === 'Actif').length} actifs ce mois
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Search Bar would go here */}
      
      {/* Customers List */}
      <Box>
        {customers.map((customer) => (
          <CustomerCard key={customer.id} customer={customer} />
        ))}
      </Box>

      {/* Add Customer FAB */}
      <Fab 
        color="primary" 
        sx={{ 
          position: 'fixed', 
          bottom: 80, 
          right: 16,
          zIndex: 1000
        }}
      >
        <Add />
      </Fab>
    </Box>
  );
};

export default CustomersScreen;