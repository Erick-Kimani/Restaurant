<script setup> 
const isLoggedIn=JSON.parse(localStorage.getItem( "IsLoggedIn"));
</script>

<template>
  <h1>Sizzling Cafe</h1>
  
    <v-app-bar color="teal-darken-3">
      <v-app-bar-title>Sizzling Cafe</v-app-bar-title>

    <v-btn to="/">Home</v-btn>
    <v-btn to="/menu">Menu</v-btn>
    <v-btn to="/contactus">ContactUs</v-btn>
    <v-btn to="/reservation">Reservation</v-btn>
    <v-btn to="/myprofle">myprofile</v-btn>
    <v-btn to="/orders" v-if="isLoggedIn">Orders</v-btn>
    <v-btn to="/login" v-else>login</v-btn>

    <v-avatar to="/userprofile" v-if="isLoggedIn" class="ml-3">
      <span class="text-h5 text-white">E</span>
    </v-avatar>
    <v-btn to="/login" v-else>Login</v-btn>
    </v-app-bar>
</template>