<script setup> 
import {ref} from 'vue'

const showPassword =ref(false)
const showConfirmPassword=ref(false)


//models
const name=ref(null)
const email=ref(null)
const phone=ref(null)
const deliveryaddress=ref(null)
const password=ref(null)

function signup(){
   const signupData={
    'name':name.value,
    'email':email.value,
    'phone':phone.value,
    'deliveryaddress':deliveryaddress.value,
    'password':password.value,

    
   }
   try {
    //save data on browser
    localStorage.setItem("signupData", JSON.stringify(signupData));
 //To Do:send data to backend
 }catch(err){
    console.error('Reservation process failed',err)
 }


}

</script>

<template>
  <v-container align="center">
    <v-row>
      <v-col>
        <v-card class ="pa-6" width="600" color="teal-darken-2">
          <v-card-title>Sign Up</v-card-title>
          <v-text-field v-model="name" label="Name" :rules="[(v) => !!v||'Name is required']"></v-text-field>
          <v-text-field v-model="email" label="Email Address"
          :rules="[
            (v) => !!v || 'Wmail is require',
            (v) => /.+@.+\..+/.test(v) || 'Email must be valid'
          ]">
         required
          </v-text-field>
          <v-text-field v-model="phone" label="Phone Number" type="number"></v-text-field>
          <v-text-field v-model= "deliveryaddress" label="Delivery address"></v-text-field>
          <v-text-field v-model="password" label="password"
          :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                        :type="showPassword ? 'text' : 'password'"
                        @click:append="showPassword = !showPassword"
                        :rules="[
                            (v) => !!v || 'Password is required',
                            (v) => v.length >= 8 || 'Password must be at least 8 characters',
                        ]"
                        required
          ></v-text-field>
          <v-text-field v-model= "comfirmpassword" label="confirm password"

               :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                        :type="showConfirmPassword ? 'text' : 'password'"
                        @click:append="showConfirmPassword = !showConfirmPassword"
                        :rules="[
                            (v) => !!v || 'Please confirm your password',
                            (v) => v === password || 'Passwords must match',
                        ]"
                        required
          ></v-text-field>
          <v-card-text>
            Already registered?
            <router-link to="/login">Back to Login</router-link>
          </v-card-text>
          <v-card-actions>
            <v-btn color="white" variant="elevated" @click="signup()">Sign Up</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>