import React from "react";

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { _posts, _timeline } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';

import { AnalyticsNews } from '../analytics-news';
import { AnalyticsOrderTimeline } from '../analytics-order-timeline';
// ----------------------------------------------------------------------

export function CategoryAnalyticsView() {

  const [selectedCategory, setSelectedCategory] = React.useState(null);

  const handleSetcategory = (id: any) =>{
    setSelectedCategory(id)
  }
  return (
    <DashboardContent maxWidth="xl">
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
        Catégories
      </Typography>

      <Grid container spacing={4}>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AnalyticsOrderTimeline title="" list={_timeline} onCategorySelected={handleSetcategory}/>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <AnalyticsNews title="Produits" list={_posts.slice(0, 5)} />
        </Grid>

      </Grid>
    </DashboardContent>
  );
}
