import { createRouter, createWebHashHistory } from "vue-router";

import Home from "./pages/Home.vue";
import Products from "./pages/Products.vue";
import ProductOne from "./pages/ProductOne.vue";
import Contact from "./pages/Contact.vue";

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", name: "Home", component: Home },
    { path: "/tomato", name: "Products", component: Products },
    { path: "/tomato-one", name: "ProductOne", component: ProductOne },
    { path: "/contact", name: "Contact", component: Contact },
  ],
});
