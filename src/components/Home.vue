<script setup> 

</script>

<template>
  <!-- Carousel -->
  <v-container>
    <v-row>
      <v-carousel>
      <v-carousel-item src="/images/alan-hardman-SU1LFoeEUkk-unsplash.jpg"></v-Carousel-item>
      <v-carousel-item src="/images/erwan-hesry-OlQ-NaEyVmQ-unsplash.jpg"></v-Carousel-item>
      <v-carousel-item src="/images/emerson-vieira-Qi7NlvF-ZsY-unsplash.jpg"></v-Carousel-item>
      <v-carousel-item src="/images/farhad-ibrahimzade-Sk6my6_KTK0-unsplash.jpg"></v-Carousel-item>
    </v-carousel>

    </v-row>
  </v-container>
<!-- About -->
   <v-container>
    <v-row>
      <v-card align ="center">
        <p class= "text-h4"><b> WELCOME TO SIZZLING CAFE</b></p>
        <p class ="text-h6">Welcome to Sizzling Cafe, where every visit is an experience. We believe that great food and great company go hand in hand. </p>
        <v-space></v-space>
        <p class ="text-h6">Our journey began with a passion for creating a warm, inviting space where friends, families, and solo diners could enjoy delicious, high-quality meals made with the freshest ingredients.</p>
        <p class ="text-h6"> At Sizzling Cafe, we're not just serving food; we're crafting memories. Our commitment is to provide a memorable dining experience, from our friendly service to our carefully curated menu. We invite you to join us and taste the difference.</p>
      </v-card>
    </v-row>
  </v-container>
<!-- News -->
   <v-container>

    <v-row>
      <v-col md="4">
      <v-card color="teal-accent-3">
<v-img 
src="/images/patrick-tomasso-GXXYkSwndP4-unsplash.jpg"
  class="align-end text-white"
  height="350"
  
  cover>
  <v-card-title></v-card-title>
</v-img>
      <v-card-subtitle><b> Sample Text</b> <br> another sample text</v-card-subtitle>
      <v-card-actions>
        <v-btn>Read More</v-btn>
      </v-card-actions>
      </v-card>
      </v-col>


      <v-col md="4">
      <v-card color="teal-accent-3">
<v-img 
src="/images/jason-leung-poI7DelFiVA-unsplash.jpg"
  class="align-end text-white"
  height="350"
  cover>
  <v-card-title></v-card-title>
</v-img>
      <v-card-subtitle> <b>Sample Text</b> <br> another sample text</v-card-subtitle>
      <v-card-actions>
        <v-btn>Read More</v-btn>
      </v-card-actions>
      </v-card>
      </v-col>

      <v-col md="4">
      <v-card color="teal-accent-3">
<v-img 
src="/images/jay-wennington-N_Y88TWmGwA-unsplash.jpg"
  class="align-end text-white"
  height="350"
  cover>
  <v-card-title></v-card-title>
</v-img>
      <v-card-subtitle><b> Sample Text</b> <br> another sample text</v-card-subtitle>
      <v-card-actions>
        <v-btn>Read More</v-btn>
      </v-card-actions>
      </v-card>
      </v-col>


    </v-row>
  </v-container>
<!-- Footer -->
   <v-container>
    <v-row>
      <v-footer class="text-center d-flex flex-column ga-2 py-4" color="teal-accent-3">
                <div class="d-flex ga-3">
                <v-btn icon="'mdi-facebook'" density="comfortable" variant="text" ></v-btn>
                <v-btn icon="'mdi-twitter'" density="comfortable" variant="text" ></v-btn>
                <v-btn icon="'mdi-linkepurple-lighten-1din'" density="comfortable" variant="text" ></v-btn>
                <v-btn icon="'mdi-instagram'" density="comfortable" variant="text" ></v-btn>
                </div>

                <v-divider class="my-2" thickness="2" width="50"></v-divider>

                <div class="text-caption font-weight-regular opacity-60">
                Phasellus feugiat arcu sapien, et iaculis ipsum elementum sit amet. Mauris cursus commodo interdum. Praesent ut risus eget metus luctus accumsan id ultrices nunc. Sed at orci sed massa consectetur dignissim a sit amet dui. Duis commodo vitae velit et faucibus. Morbi vehicula lacinia malesuada. Nulla placerat augue vel ipsum ultrices, cursus iaculis dui sollicitudin. Vestibulum eu ipsum vel diam elementum tempor vel ut orci. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                </div>

                <v-divider></v-divider>

                <div>
                {{ new Date().getFullYear() }} — <strong>Vuetify</strong>
                </div>
            </v-footer>
    </v-row>
  </v-container>
</template>