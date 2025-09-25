="cen"<script setup> 
const menuItem= {
    name:'iced coffee',
    image:"/images/menu/fahmi-fakhrudin-nzyzAUsbV0M-unsplash.jpg",
    price:'KSH 400',
    description:'Mixture of black coffee and vanilla ice cream',
    category:'Beverage'
}
</script>

<template>
 <v-container fluid class="d-flex fill-height" align="center">
  <v-row>
    <v-col md="6">
       <v-card class="pa-6 rounded-Ig" justify="center">
       </v-card>
    </v-col>
    <v-col md="6">
      <v-card class="pa-6 rounded-Ig" justify="center">
        <v-card-title>{{ menuItem.name }}</v-card-title>
        <v-card-subtitle>{{ menuItem.price }}</v-card-subtitle>
        <v-card-text>{{ menuItem.description }}</v-card-text>
        <v-card-text>Quantity:<v-text-field></v-text-field></v-card-text>
        <v-card-actions>
          <v-btn color="teal-darken-3" >Order</v-btn>
        </v-card-actions>
      </v-card>
    </v-col> 
  </v-row>
 </v-container>
</template>