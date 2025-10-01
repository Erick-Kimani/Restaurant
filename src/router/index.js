import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/components/Home.vue'
import ContactUs from '@/components/ContactUs.vue'
import Login from '@/components/Login.vue'
import SignUp from '@/components/SignUp.vue'
import Menu from '@/components/Menu.vue'
import MenuItem from '@/components/MenuItem.vue'
import Orders from '@/components/Orders.vue'
import Reservation from '@/components/Reservation.vue'
import Userprofile from '@/components/Userprofile.vue'
import Admin from '@/components/Admin.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
{ name:'home',
  path:'/',
  component:Home
},
{name:'ContactUs',
  path:'/contactus',
  component: ContactUs
},
{name:'menu',
  path:'/menu',
  component: Menu
},
{name:'Login',
  path:'/Login',
  component:Login
},
{name:'Menuitem',
  path:'/Menuitem',
  component: MenuItem
},
{name:'Signup',
  path:'/Signup',
  component:SignUp
},
{name:'Reservation',
  path:'/Reservation',
  component:Reservation
},
{name:'ContactUs',
  path:'/ContactUs',
  component:ContactUs
},
{name:'Orders',
  path:'/Orders',
  component:Orders
},
{name:'admin',
  path:'/admin',
  component:Admin
}
  ],
})
export default router
