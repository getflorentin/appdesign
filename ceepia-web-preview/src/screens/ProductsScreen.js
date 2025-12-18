import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent,
  CardMedia,
  Grid,
  Chip,
  IconButton,
  Fab
} from '@mui/material';
import {
  Add,
  Wine,
  Inventory2,
  QrCodeScanner
} from '@mui/icons-material';

const ProductCard = ({ product }) => (
  <Card sx={{ height: '100%' }}>
    <CardMedia
      component="div"
      sx={{
        height: 120,
        bgcolor: 'primary.light',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Wine sx={{ fontSize: 48, color: 'white' }} />
    </CardMedia>
    <CardContent sx={{ pb: '16px !important' }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom noWrap>
        {product.name}
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        {product.vintage} • {product.region}
      </Typography>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Typography variant="h6" color="primary.main" fontWeight="bold">
          €{product.price}
        </Typography>
        <Chip 
          label={`${product.stock} en stock`} 
          size="small"
          color={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
        />
      </Box>
      <Typography variant="caption" color="text.secondary">
        Catégorie: {product.category}
      </Typography>
    </CardContent>
  </Card>
);

const ProductsScreen = () => {
  const products = [
    {
      id: 1,
      name: "Château Margaux 2016",
      vintage: "2016",
      region: "Margaux, Bordeaux",
      category: "Rouge",
      price: 850,
      stock: 24,
      image: null
    },
    {
      id: 2,
      name: "Dom Pérignon Vintage",
      vintage: "2014",
      region: "Épernay, Champagne",
      category: "Champagne",
      price: 320,
      stock: 12,
      image: null
    },
    {
      id: 3,
      name: "Chablis Grand Cru",
      vintage: "2020",
      region: "Chablis, Bourgogne",
      category: "Blanc",
      price: 95,
      stock: 48,
      image: null
    },
    {
      id: 4,
      name: "Barolo Brunate",
      vintage: "2018",
      region: "Piémont, Italie",
      category: "Rouge",
      price: 180,
      stock: 6,
      image: null
    },
    {
      id: 5,
      name: "Sancerre Les Monts",
      vintage: "2022",
      region: "Loire, France",
      category: "Blanc",
      price: 42,
      stock: 36,
      image: null
    },
    {
      id: 6,
      name: "Rioja Gran Reserva",
      vintage: "2015",
      region: "Rioja, Espagne",
      category: "Rouge",
      price: 65,
      stock: 0,
      image: null
    }
  ];

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const lowStockCount = products.filter(p => p.stock <= 10 && p.stock > 0).length;

  return (
    <Box>
      {/* Header Stats */}
      <Card sx={{ mb: 2, bgcolor: 'info.main', color: 'white' }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="between">
            <Inventory2 sx={{ fontSize: 32, mr: 2 }} />
            <Box>
              <Typography variant="h5" fontWeight="bold">
                {totalProducts} Produits
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {totalStock} unités • {lowStockCount} stock faible
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Box display="flex" gap={1} mb={2}>
        <Card sx={{ flex: 1, bgcolor: 'secondary.light' }}>
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <QrCodeScanner sx={{ fontSize: 24, mb: 0.5 }} />
            <Typography variant="caption" display="block">
              Scanner
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, bgcolor: 'primary.light', color: 'white' }}>
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <Add sx={{ fontSize: 24, mb: 0.5 }} />
            <Typography variant="caption" display="block">
              Ajouter
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Products Grid */}
      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item xs={6} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {/* Add Product FAB */}
      <Fab 
        color="secondary" 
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

export default ProductsScreen;