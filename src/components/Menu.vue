<script setup> 

const menu={
  1:{
    name:'iced coffee',
    image:"/images/menu/fahmi-fakhrudin-nzyzAUsbV0M-unsplash.jpg",
    price:400,
    description:'A mixture of black coffee and vanilla ice cream',
    category:'Beverage'
  },
  2:{
    name:'Vanilla cake',
    image:"images/menu/american-heritage-chocolate-vdx5hPQhXFk-unsplash.jpg",
    price:900,
    description:'Vanilla cake iced with chocolate cream',
    category: 'food'
  },
  3:{
    name:'Burger',
    image:"images/menu/amirali-mirhashemian-sc5sTPMrVfk-unsplash.jpg",
    price:350,
    decription: 'Bacon meat with letic or any of the available additives',
    category:'food'
  },
  4:{
    name:'Hotdog',
    image:"images/menu/daniel-lloyd-blunk-fernandez-FjXCbRMMSSc-unsplash.jpg",
    price:210,
    description:'pork , beef , chicken sausages are available. Additives:Ketchup, chilli, Mayonnaise',
    category:'food',
  },
  5:{
    name:'Apple pie',
    image:"images/menu/diliara-garifullina-Lkb1g9ivC2c-unsplash.jpg",
    price: '500-small 700-medium 1000-large',
    description: 'vanilla flavoured chips toppings',
    category:'food'
  },
  6:{
    name:'Ice-cream',
    image:'images/menu/hanlin-sun-1w1owJaMeDw-unsplash.jpg',
    price:200,
    description:'Vanilla, strawberry, chocolate',
    category:'food'
  },
  7:{
    name:'beef stew',
    image : "images/menu/laura-ohlman-y_7KLDoPlAc-unsplash.jpg",
    price:450,
    description:'soup available',
    category: 'food'
  },
  8:{
    name:'pizza',
    image:"images/menu/mahyar-motebassem-pGA4zHvpo5E-unsplash.jpg",
    price:650,
    description:'small,medium, large avaialble',
    category:'food'
  },
  9:{
    name:'pasta/french fries',
    image:"images/menu/nerfee-mirandilla-o1EDsUFmuXQ-unsplash.jpg",
    price:500,
    description:'additives available letic,',
    category:'food'
  },
  10:{
    name:'french fries and beef',
    image:"images/menu/tim-toomey-pe9dvM1rQkM-unsplash.jpg",
    price:850,
    precription:'additives available letic',
    category:'food'
  }
}
</script>

<template>
  <h1>Menu</h1>
  <v-container>
<v-row>
  <v-col md="4" v-for="item in menu" :key ="item">
    <v-card color="teal-darken-3">
    <v-img :src="item.image" height="300" width="300" cover></v-img> 
    <v-row>
      <v-col md="6">
        <v-card-title>{{ item.name }}</v-card-title>
      </v-col>
      <v-col md="6"></v-col>
      <v-chip>{{ item.category }}</v-chip>
    </v-row>
    <v-card-subtitle>{{ item.description }}</v-card-subtitle>
    <v-card-actions>
    <v-card-title>{{ item.price }}</v-card-title>
    <v-btn>Order</v-btn>
    </v-card-actions>
    </v-card>
  </v-col>
</v-row>
  </v-container>
</template>