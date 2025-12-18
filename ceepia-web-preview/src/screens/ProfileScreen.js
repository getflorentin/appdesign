import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Switch,
  Divider,
  Button
} from '@mui/material';
import {
  Person,
  Business,
  Email,
  Phone,
  LocationOn,
  Notifications,
  Security,
  Language,
  Help,
  ExitToApp,
  Settings
} from '@mui/icons-material';

const ProfileItem = ({ icon: Icon, primary, secondary, action, color = "inherit" }) => (
  <ListItem>
    <ListItemAvatar>
      <Avatar sx={{ bgcolor: color === "inherit" ? 'grey.100' : `${color}.light`, color: color === "inherit" ? 'text.primary' : `${color}.main` }}>
        <Icon />
      </Avatar>
    </ListItemAvatar>
    <ListItemText primary={primary} secondary={secondary} />
    {action}
  </ListItem>
);

const ProfileScreen = () => {
  return (
    <Box>
      {/* Profile Header */}
      <Card sx={{ mb: 2, bgcolor: 'primary.main', color: 'white' }}>
        <CardContent sx={{ textAlign: 'center', py: 3 }}>
          <Avatar 
            sx={{ 
              width: 80, 
              height: 80, 
              bgcolor: 'white', 
              color: 'primary.main',
              margin: '0 auto',
              mb: 2,
              fontSize: '2rem',
              fontWeight: 'bold'
            }}
          >
            GF
          </Avatar>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Georges Florentin
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            Directeur Commercial
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Ceepia Wine Solutions
          </Typography>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Informations de Contact
          </Typography>
          <List sx={{ py: 0 }}>
            <ProfileItem 
              icon={Business}
              primary="Ceepia Wine Solutions"
              secondary="Entreprise"
            />
            <ProfileItem 
              icon={Email}
              primary="georges.florentin@ceepia.com"
              secondary="Email professionnel"
            />
            <ProfileItem 
              icon={Phone}
              primary="+33 6 12 34 56 78"
              secondary="Téléphone"
            />
            <ProfileItem 
              icon={LocationOn}
              primary="Bordeaux, Nouvelle-Aquitaine"
              secondary="Localisation"
            />
          </List>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Paramètres
          </Typography>
          <List sx={{ py: 0 }}>
            <ProfileItem 
              icon={Notifications}
              primary="Notifications"
              secondary="Recevoir les alertes"
              action={<Switch defaultChecked color="primary" />}
              color="primary"
            />
            <Divider component="li" />
            <ProfileItem 
              icon={Security}
              primary="Sécurité"
              secondary="Mot de passe et authentification"
              color="secondary"
            />
            <Divider component="li" />
            <ProfileItem 
              icon={Language}
              primary="Langue"
              secondary="Français"
              color="info"
            />
          </List>
        </CardContent>
      </Card>

      {/* Support & Info */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Support
          </Typography>
          <List sx={{ py: 0 }}>
            <ProfileItem 
              icon={Help}
              primary="Centre d'aide"
              secondary="FAQ et assistance"
              color="info"
            />
            <Divider component="li" />
            <ProfileItem 
              icon={Settings}
              primary="À propos de l'application"
              secondary="Version 1.0.0"
            />
          </List>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card>
        <CardContent>
          <Button 
            fullWidth 
            variant="outlined" 
            color="error"
            size="large"
            startIcon={<ExitToApp />}
            sx={{ py: 1.5 }}
          >
            Se déconnecter
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProfileScreen;