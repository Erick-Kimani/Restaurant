<script setup> 

const menu={
  1:{
    name:'iced coffee',
    image:"/images/menu/fahmi-fakhrudin-nzyzAUsbV0M-unsplash.jpg",
    price:'KSH 400',
    description:'Mixture of black coffee and vanilla ice cream',
    longDescription:'',
    category:'Beverage'
  },
  2:{
    name:'Vanilla cake',
    image:"images/menu/american-heritage-chocolate-vdx5hPQhXFk-unsplash.jpg",
    price:'KSH 900',
    description:'Vanilla cake iced with chocolate cream',
    category: 'food'
  },
  3:{
    name:'Burger',
    image:"images/menu/amirali-mirhashemian-sc5sTPMrVfk-unsplash.jpg",
    price: 'KSH 350',
    description:'Bacon meat available additives',
    category:'food'
  },
  4:{
    name:'Hotdog',
    image:"images/menu/daniel-lloyd-blunk-fernandez-FjXCbRMMSSc-unsplash.jpg",
    price:'KSH 210',
    description:'pork , beef , chicken sausages. Additives:Ketchup, chilli, Mayonnaise',
    category:'food',
  },
  5:{
    name:'Apple pie',
    image:"images/menu/diliara-garifullina-Lkb1g9ivC2c-unsplash.jpg",
    price: 'KSH 600',
    description: 'vanilla flavoured chips toppings',
    category:'food'
  },
  6:{
    name:'Ice-cream',
    image:'images/menu/hanlin-sun-1w1owJaMeDw-unsplash.jpg',
    price:'KSH 200',
    description:'Vanilla, strawberry,chocolate',
    category:'food'
  },
  7:{
    name:'beef stew',
    image : "images/menu/laura-ohlman-y_7KLDoPlAc-unsplash.jpg",
    price:'KSH 450',
    description:'soup available',
    category: 'food'
  },
  8:{
    name:'pizza',
    image:"images/menu/mahyar-motebassem-pGA4zHvpo5E-unsplash.jpg",
    price:'KSH 650 medium',
    description:'small,medium,large ',
    category:'food'
  },
  9:{
    name:'pasta/french fries',
    image:"images/menu/nerfee-mirandilla-o1EDsUFmuXQ-unsplash.jpg",
    price:'KSH 500',
    description:'additives:letic,ketchup,chilli',
    category:'food'
  },
  10:{
    name:'french fries and beef',
    image:"images/menu/tim-toomey-pe9dvM1rQkM-unsplash.jpg",
    price:'KSH 850',
    description:'Additives:letic',
    category:'food'
  },
  11:{
    name:'Bacon and eggs breakfast',
    image:"images/menu/wright-brand-bacon-QE_UTZZGDD8-unsplash.jpg",
    price:'KSH 400',
    description:'Available',
    category:'food'
  },
  12:{
    name:'Fruit smoothie',
    image:"images/menu/jugoslocos-8DEIlmz7IfA-unsplash.jpg",
    price:'KSH 220',
    description:'Flavours:mango,orange,pineapple',
    category:'beverage'
  }

}
</script>

<template>
  <h1>Menu</h1>
  <v-container>
<v-row>
  <v-col md="4" v-for="item in menu" :key ="item">
    <v-card color="teal-darken-3">
    <v-img :src="item.image" height="350" width="350" cover></v-img> 
    <v-row>
      <v-col md="7.69">
        <v-card-title>{{ item.name }}</v-card-title>
      </v-col>
      <v-col md="7.69"></v-col>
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