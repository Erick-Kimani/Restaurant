<script setup> 
const isLoggedIn=localStorage.getItem
const isAdmin=true
</script>

<template>
  <h1>Sizzling Cafe</h1>
  
    <v-app-bar color="teal-darken-3">
      <v-app-bar-title>Sizzling Cafe</v-app-bar-title>

    <v-btn to="/">Home</v-btn>
    <v-btn to="/menu">Menu</v-btn>
    <v-btn to="/contactus">ContactUs</v-btn>
    <v-btn to="/reservation">Reservation</v-btn>
    <v-btn to="/myprofle">Signup</v-btn>
    <v-btn to="/orders" v-if="isLoggedIn"> My Orders</v-btn>
    <v-btn to="/admin" v-if="isLoggedIn && isAdmin" >Admin</v-btn>
    
    <v-avatar to="/userprofile" v-if="isLoggedIn">
      <span class="text-h5 text-white">E</span>
    </v-avatar>


    <v-avatar to="/login" v-else>Login</v-avatar>

    </v-app-bar>
</template>