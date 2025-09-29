
import {ref,computed} from 'vue'
import { defineStore } from 'pinia'
export const useMenuStore = defineStore('menu',  {
    state: () => {
         const menu = { 
        1:{
            name:'iced coffee',
            image:"/images/menu/fahmi-fakhrudin-nzyzAUsbV0M-unsplash.jpg",
            price:'KSH 400',
            description:'Mixture of black coffee and vanilla ice cream',
            longDescription:"Sweet, chilled perfection. Treat yourself.",
            category:'Beverage'
        },
        2:{
            name:'Vanilla cake',
            image:"images/menu/american-heritage-chocolate-vdx5hPQhXFk-unsplash.jpg",
            price:'KSH 900',
            description:'Vanilla cake iced with chocolate cream',
            longDescription:"Craving something sweet? Our light and airy Vanilla Dream Cake is calling your name.",
            category: 'food'
        },
        3:{
            name:'Burger',
            image:"images/menu/amirali-mirhashemian-sc5sTPMrVfk-unsplash.jpg",
            price: 'KSH 350',
            description:'Bacon meat available additives',
            longDescription:"The only question is: can you handle this much flavor? Get the burger.",
            category:'food'
        },
        4:{
            name:'Hotdog',
            image:"images/menu/daniel-lloyd-blunk-fernandez-FjXCbRMMSSc-unsplash.jpg",
            price:'KSH 210',
            description:'pork , beef , chicken sausages',
            longDescription:"Flavor explosion in every bite. Try our signature Hotdog!",
            category:'food',
        },
        5:{
            name:'Apple pie',
            image:"images/menu/diliara-garifullina-Lkb1g9ivC2c-unsplash.jpg",
            price: 'KSH 600',
            description: 'vanilla flavoured chips toppings',
            longDescription:"The perfect slice awaits. Hand-crafted Apple Pie—cinnamon-spiced, buttery, and utterly irresistible.",
            category:'food'
        },
        6:{
            name:'Ice-cream',
            image:'images/menu/hanlin-sun-1w1owJaMeDw-unsplash.jpg',
            price:'KSH 200',
            description:'Vanilla, strawberry,chocolate',
            longDescription:"Your daily escape is just a scoop away. Treat yourself.",
            category:'food'
        },
        7:{
            name:'beef stew',
            image : "images/menu/laura-ohlman-y_7KLDoPlAc-unsplash.jpg",
            price:'KSH 450',
            description:'soup available',
            longDescription:"Dinner is solved. Stop in for a satisfying plate of our Beef Stew!",
            category: 'food'
        },
        8:{
            name:'pizza',
            image:"images/menu/mahyar-motebassem-pGA4zHvpo5E-unsplash.jpg",
            price:'KSH 650 medium',
            description:'small,medium,large',
            longDescription:"Freshness You Can Taste: Hand-tossed dough, premium toppings, and melted mozzarella. Experience real pizza.",
            category:'food'
        },
        9:{
            name:'pasta/french fries',
            image:"images/menu/nerfee-mirandilla-o1EDsUFmuXQ-unsplash.jpg",
            price:'KSH 500',
            description:'additives:letic,ketchup,chilli',
            longDescription:"Why choose? Get the best of both worlds: Pasta + Fries. Lunch is served!",
            category:'food'
        },
        10:{
            name:'french fries and beef',
            image:"images/menu/tim-toomey-pe9dvM1rQkM-unsplash.jpg",
            price:'KSH 850',
            description:'Additives:letic',
            longDescription:"The Ultimate Comfort Duo: Perfect Golden Fries paired with juicy, seasoned Beef. Lunch and Dinner sorted!",
            category:'food'
        },
        11:{
            name:'Bacon and eggs breakfast',
            image:"images/menu/wright-brand-bacon-QE_UTZZGDD8-unsplash.jpg",
            price:'KSH 400',
            description:'Available',
            longDescription:"Craving that classic morning hit? Your bacon and eggs fix is ready. Don't wait—dig in!",
            category:'food'
        },
        12:{
            name:'Fruit smoothie',
            image:"public/Menu/jugoslocos-8DEIlmz7IfA-unsplash.jpg",
            price:'KSH 220',
            description:'Flavours:mango,orange,pineapple',
            longDescription:"Craving something sweet, cold and guilt-free? Treat yourself to a real fruit smoothie today!",
            category:'beverage'
        },
    };
       
        const selectedMenuItem = ref(null)

        return { menu, selectedMenuItem }
    },
    actions:{
         updateSelectedMenuItem (menuItem) {
           this.selectedMenuItem = menuItem
       }
    }
})
