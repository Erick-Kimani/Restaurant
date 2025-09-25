<script setup> 
//imports
import {ref} from 'vue'

const showMenu=ref(false)
//const reservationTime=ref(null)

//models
const name=ref(null)
const phone=ref(null) 
const noOfpeople=ref(null)
const reservationDate=ref(null)
const reservationTime=ref(null)
const  location=ref(null)

//functions
//make reservation-add reservation details to local store
function makeReservation(){
    const newReservation ={
        name:name.value,
        phone:phone.value,
        noOfpeople:noOfpeople.value,
        date:reservationDate.value,
        time:reservationTime.value,
        location:location.value,
    }
 try {
    //save data on browser
    localStorage.setItem(
        "reservation", 
        JSON.stringly(newsReservation)
 );
 //To Do:send data to backend
 }catch(err){
    console.error('Reservation process failed',err)
 }

}

 </script>
<template>
  <h1>Reservation</h1>
    <v-container fluid class="d-flex fill-height" align="center">
        <v-row>
            <v-col>
            <v-card max-width="1200">
                <v-container>
                        <v-row>
                            <v-col>
                                    <v-row>
                                        <p class="text-h5 text-center">Make a Reservation</p>
                                    </v-row>
                                    <v-row>
                                        <v-col md="4">Name</v-col>
                                        <v-col md="8">
                                            <v-text-field label="Name" v-model="name"> </v-text-field>
                                        </v-col>
                                    </v-row>
                                <v-row>
                                        <v-col md="4">Phone</v-col>
                                        <v-col md="8">
                                            <v-text-field label="25491019109" type="number"></v-text-field>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col md="4">No. of People</v-col>
                                        <v-col md="8">
                                            <v-text-field v-model="noOfpeople"></v-text-field>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col md="4">Date</v-col>
                                        <v-col md="8">
                                            <v-date-input v-model="reservationDate"></v-date-input>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col md="4">Time</v-col>
                                        <v-col md="8">
                                            <v-text-field :model-value="reservationTime" label="Picker in menu" prepend-icon="mdi-clock-time-four-outline" readonly >
                                                <v-menu v-model="showMenu" :close-on-content-click="false" activator="parent" min-width="0" >
                                                    <v-time-picker v-model="reservationTime"></v-time-picker>
                                                </v-menu>
                                            </v-text-field>
                                        </v-col>
                                    
                                    </v-row>
                                    <v-row>
                                        <v-col md="4">Location</v-col>
                                        <v-col md="8">
                                            <v-radio-group v-model="location" inline>
                                            <v-row>
                                                <v-col md="4">
                                                    <v-radio label="Madaraka" value="Madaraka"></v-radio>
                                                </v-col>
                                                <v-col md="4">
                                                    <v-radio label="CBD" value="CBD"></v-radio>
                                                </v-col>
                                                <v-col md="4">
                                                    <v-radio label="Your Home" value="Your Home"></v-radio>
                                                </v-col>
                                            </v-row>
                                            </v-radio-group>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col align="center">
                                            <v-btn>Make Reservation</v-btn>
                                        </v-col>
                                    </v-row>
                            </v-col>
                        </v-row>
                </v-container> 
            </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
