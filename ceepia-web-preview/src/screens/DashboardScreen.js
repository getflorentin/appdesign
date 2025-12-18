import React from 'react';
import { 
  Box, 
  Paper, 
  Typography, 
  Grid, 
  Card, 
  CardContent,
  LinearProgress,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip
} from '@mui/material';
import {
  TrendingUp,
  People,
  Inventory,
  ShoppingCart,
  Euro,
  Assessment
} from '@mui/icons-material';

const StatCard = ({ title, value, icon: Icon, color = "primary", trend }) => (
  <Card sx={{ height: '100%', bgcolor: `${color}.main`, color: 'white' }}>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
        <Icon sx={{ fontSize: 28 }} />
        <Typography variant="h5" fontWeight="bold">{value}</Typography>
      </Box>
      <Typography variant="body2" sx={{ opacity: 0.9 }}>{title}</Typography>
      {trend && (
        <Box display="flex" alignItems="center" mt={1}>
          <TrendingUp sx={{ fontSize: 16, mr: 0.5 }} />
          <Typography variant="caption">+{trend}%</Typography>
        </Box>
      )}
    </CardContent>
  </Card>
);

const RecentActivity = () => {
  const activities = [
    { id: 1, action: "Nouvelle commande", client: "Château Margaux", amount: "€2,450", time: "Il y a 2h" },
    { id: 2, action: "Client ajouté", client: "Domaine Romanée", amount: null, time: "Il y a 4h" },
    { id: 3, action: "Commande livrée", client: "Clos de Vougeot", amount: "€1,890", time: "Il y a 6h" }
  ];

  return (
    <Paper sx={{ p: 2, mt: 2 }}>
      <Typography variant="h6" gutterBottom fontWeight="bold">
        Activité Récente
      </Typography>
      <List>
        {activities.map((activity) => (
          <ListItem key={activity.id} sx={{ px: 0 }}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                <ShoppingCart sx={{ fontSize: 16 }} />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={activity.action}
              secondary={
                <Box component="span">
                  {activity.client} • {activity.time}
                  {activity.amount && (
                    <Chip 
                      label={activity.amount} 
                      size="small" 
                      color="primary" 
                      sx={{ ml: 1, height: 20 }} 
                    />
                  )}
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

const DashboardScreen = () => {
  return (
    <Box>
      {/* Welcome Section */}
      <Paper sx={{ p: 3, mb: 2, bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Bonjour, Georges 👋
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          Voici un aperçu de votre activité aujourd'hui
        </Typography>
      </Paper>

      {/* Stats Grid */}
      <Grid container spacing={2} mb={2}>
        <Grid item xs={6}>
          <StatCard 
            title="Clients Actifs" 
            value="847" 
            icon={People}
            color="primary"
            trend="12"
          />
        </Grid>
        <Grid item xs={6}>
          <StatCard 
            title="Produits" 
            value="1,249" 
            icon={Inventory}
            color="secondary"
          />
        </Grid>
        <Grid item xs={6}>
          <StatCard 
            title="Commandes" 
            value="156" 
            icon={ShoppingCart}
            color="success"
            trend="8"
          />
        </Grid>
        <Grid item xs={6}>
          <StatCard 
            title="CA Mensuel" 
            value="€48,920" 
            icon={Euro}
            color="info"
            trend="15"
          />
        </Grid>
      </Grid>

      {/* Performance Chart */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Box display="flex" alignItems="center" mb={2}>
          <Assessment sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6" fontWeight="bold">
            Performance Mensuelle
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Ventes: 78% de l'objectif
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={78} 
            sx={{ height: 8, borderRadius: 4, mb: 2 }}
          />
          
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Nouveaux clients: 92% de l'objectif
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={92} 
            color="secondary"
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>
      </Paper>

      {/* Recent Activity */}
      <RecentActivity />
    </Box>
  );
};

export default DashboardScreen;