import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Fab,
  Divider
} from '@mui/material';
import {
  Add,
  ShoppingCart,
  AccessTime,
  CheckCircle,
  Cancel,
  LocalShipping
} from '@mui/icons-material';

const OrderCard = ({ order }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'En cours':
        return <AccessTime sx={{ fontSize: 18 }} />;
      case 'Livrée':
        return <CheckCircle sx={{ fontSize: 18 }} />;
      case 'Annulée':
        return <Cancel sx={{ fontSize: 18 }} />;
      case 'Expédiée':
        return <LocalShipping sx={{ fontSize: 18 }} />;
      default:
        return <ShoppingCart sx={{ fontSize: 18 }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'En cours':
        return 'warning';
      case 'Livrée':
        return 'success';
      case 'Annulée':
        return 'error';
      case 'Expédiée':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ pb: '16px !important' }}>
        <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={2}>
          <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Commande #{order.id}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {order.client} • {order.date}
            </Typography>
          </Box>
          <Chip 
            icon={getStatusIcon(order.status)}
            label={order.status}
            size="small"
            color={getStatusColor(order.status)}
          />
        </Box>

        <Divider sx={{ my: 1 }} />

        <List sx={{ py: 0 }}>
          {order.items.map((item, index) => (
            <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: 'primary.light', width: 32, height: 32 }}>
                  <ShoppingCart sx={{ fontSize: 16 }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography variant="body2">
                    {item.name}
                  </Typography>
                }
                secondary={`Qté: ${item.quantity} • €${item.price}/u`}
              />
              <Typography variant="body2" fontWeight="bold" color="primary.main">
                €{(item.quantity * item.price).toFixed(2)}
              </Typography>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 1 }} />

        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="body2" color="text.secondary">
            Total commande
          </Typography>
          <Typography variant="h6" fontWeight="bold" color="primary.main">
            €{order.total.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

const OrdersScreen = () => {
  const orders = [
    {
      id: "2024001",
      client: "Château Margaux",
      date: "15 Jan 2024",
      status: "Livrée",
      total: 2450.00,
      items: [
        { name: "Bordeaux Rouge 2020", quantity: 12, price: 85.50 },
        { name: "Sauternes 2019", quantity: 6, price: 145.00 },
        { name: "Médoc 2021", quantity: 24, price: 42.50 }
      ]
    },
    {
      id: "2024002",
      client: "Domaine Romanée-Conti",
      date: "14 Jan 2024",
      status: "En cours",
      total: 1890.00,
      items: [
        { name: "Bourgogne Blanc 2022", quantity: 18, price: 75.00 },
        { name: "Chablis Premier Cru", quantity: 12, price: 95.00 }
      ]
    },
    {
      id: "2024003",
      client: "Champagne Krug",
      date: "13 Jan 2024",
      status: "Expédiée",
      total: 3200.00,
      items: [
        { name: "Champagne Brut", quantity: 10, price: 180.00 },
        { name: "Champagne Rosé", quantity: 8, price: 220.00 }
      ]
    },
    {
      id: "2024004",
      client: "Clos de Vougeot",
      date: "12 Jan 2024",
      status: "Annulée",
      total: 890.00,
      items: [
        { name: "Côte de Nuits 2020", quantity: 6, price: 125.00 },
        { name: "Gevrey-Chambertin", quantity: 2, price: 180.00 }
      ]
    }
  ];

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'En cours').length;
  const totalRevenue = orders
    .filter(o => o.status === 'Livrée')
    .reduce((sum, order) => sum + order.total, 0);

  return (
    <Box>
      {/* Header Stats */}
      <Card sx={{ mb: 2, bgcolor: 'success.main', color: 'white' }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="between">
            <ShoppingCart sx={{ fontSize: 32, mr: 2 }} />
            <Box>
              <Typography variant="h5" fontWeight="bold">
                {totalOrders} Commandes
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {pendingOrders} en cours • €{totalRevenue.toLocaleString()} CA
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Box display="flex" gap={1} mb={2}>
        {['En cours', 'Expédiée', 'Livrée', 'Annulée'].map((status) => {
          const count = orders.filter(o => o.status === status).length;
          return (
            <Card key={status} sx={{ flex: 1 }}>
              <CardContent sx={{ textAlign: 'center', py: 1 }}>
                <Typography variant="h6" fontWeight="bold">
                  {count}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {status}
                </Typography>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* Orders List */}
      <Box>
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </Box>

      {/* Add Order FAB */}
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

export default OrdersScreen;