<script setup> 
import {useMenuStore} from '../stores/menu'
import {useRouter} from 'vue-router'

const router=useRouter()
const menustore= useMenuStore()
const menu= menustore.menu

  function view(menu){
   menustore.updateSelectedMenuItem(menu)//Keep track of 
   router.push('/menuitem')
  }
</script>

<template>
  <h1>Menu</h1>

  <v-container>
<v-row>
  <v-col md="4" v-for="item in menu" :key ="item">
    <v-card color="teal-darken-3">
    <v-img :src="item.image" height="390" width="390" cover></v-img> 
    <v-row>
      <v-col md="7.69">
        <v-card-title>{{ item.name }}</v-card-title>
      </v-col>
      <v-col md="7.69"></v-col>
      <v-chip>{{ item.category }}</v-chip>
    </v-row>
    <v-card-subtitle>{{ item.description }}</v-card-subtitle>
    <v-card-title>{{ item.price }}</v-card-title>
    <v-card-actions>
      <v-btn @click="view(item)">View</v-btn>
    <v-btn>Order</v-btn>
    </v-card-actions>
    </v-card>
  </v-col>
</v-row>
  </v-container>
</template>