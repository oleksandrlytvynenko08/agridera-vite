<template>
  <div>
    <header>
      <div class="header-white-bar border-top border-light border-2">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-md-3 position-relative d-flex justify-content-center justify-content-md-start">
              <img src="/images/logo.png" alt="Agridera Logo" class="img-fluid logo-img" style="max-height: 70px" />
              <svg class="mobile-menu-icon" viewBox="0 0 24 24" fill="none" stroke="#2b3a41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </div>
            <div class="col-md-9 d-flex flex-column align-items-end justify-content-center">
              <div class="search-container d-flex align-items-center">
                <input type="text" class="search-box" placeholder="Search" />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2b3a41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="cursor: pointer">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <nav class="nav">
                <router-link class="nav-link" to="/">Home</router-link>
                <router-link class="nav-link" to="#">Company Profile</router-link>
                <router-link class="nav-link" to="/tomato">Products</router-link>
                <router-link class="nav-link" to="#">Services</router-link>
                <router-link class="nav-link" to="#">R & D</router-link>
                <router-link class="nav-link" to="/contact">Contact</router-link>
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-section-contact"></div>
    </header>

    <main style="padding: 60px 0; background: #fafafa">
      <div class="container">
        <h2 style="font-family: 'Roboto Slab', serif; font-size: 36px; color: #2b3a41; margin-bottom: 5px">Contact us</h2>
        <div class="separator">xxxxx</div>

        <!-- Shopping Cart -->
        <div v-if="!orderSubmitted" class="mb-5">
          <h4 style="color: #5b9446; font-family: 'Roboto Slab', serif; margin-bottom: 20px">Your Cart</h4>
          <div class="table-responsive bg-white p-3 shadow-sm" v-if="cart.length > 0">
            <table class="table align-middle">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Description</th>
                  <th class="text-center">Remove</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in cart" :key="item.id">
                  <td><img :src="item.image" alt="Product" style="width: 50px" /></td>
                  <td style="font-weight: bold; color: #4a7c36">{{ item.name }}</td>
                  <td style="font-size: 14px; color: #6c757d">{{ item.desc }}</td>
                  <td class="text-center">
                    <button @click="removeFromCart(item.id)" class="btn btn-sm btn-outline-danger" style="border-radius: 50%">✕</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p v-else class="text-muted">Your cart is empty.</p>
        </div>

        <!-- Forms -->
        <form @submit.prevent="makeOrder" v-if="!orderSubmitted">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group"><label>Name *</label><input type="text" class="form-control" v-model="contactFields.name" required /></div>
              <div class="form-group"><label>Company Name</label><input type="text" class="form-control" v-model="contactFields.company" /></div>
              <div class="form-group"><label>Position</label><input type="text" class="form-control" v-model="contactFields.position" /></div>
              <div class="form-group"><label>City</label><input type="text" class="form-control" v-model="contactFields.city" /></div>
              <div class="form-group"><label>Country</label><input type="text" class="form-control" v-model="contactFields.country" /></div>
              <div class="form-group"><label>Telephone</label><input type="text" class="form-control" v-model="contactFields.phone" /></div>
              <div class="form-group"><label>Email *</label><input type="email" class="form-control" v-model="contactFields.email" required /></div>
            </div>

            <div class="col-md-6">
              <div class="form-group">
                <label>You are a</label>
                <select class="form-control" v-model="contactFields.type">
                  <option>seed producer</option>
                  <option>distributor</option>
                  <option>farmer</option>
                </select>
              </div>
              <div class="form-group"><label>If other, please specify</label><input type="text" class="form-control" v-model="contactFields.other" /></div>
              <div class="form-group"><label>You are interested in</label><textarea class="form-control" rows="8" style="height: auto; border-radius: 20px !important" v-model="contactFields.interest"></textarea></div>

              <label>Please type this code</label>
              <div class="captcha-container">
                <div style="font-family: 'Roboto Slab', serif; font-style: italic; font-size: 24px">7 C J 3</div>
                <input type="text" class="form-control" style="width: 150px; margin-bottom: 0" required />
                <button type="submit" class="btn-send-message" :disabled="cart.length === 0">Send Order</button>
              </div>
            </div>
          </div>
        </form>

        <!-- Success alert -->
        <div v-if="orderSubmitted" class="bg-white p-5 shadow-sm text-center mt-4">
          <h3 style="color: #5b9446; font-family: 'Roboto Slab', serif">Thank you, {{ contactFields.name }}!</h3>
          <p>Your order has been successfully placed.</p>
          <div class="text-left mt-4 mx-auto" style="max-width: 400px; background: #f9f9f9; padding: 20px; border-radius: 10px">
            <p><strong>Email:</strong> {{ contactFields.email }}</p>
            <p><strong>Company:</strong> {{ contactFields.company || "Not specified" }}</p>
            <p><strong>City/Country:</strong> {{ contactFields.city || "Not specified" }}, {{ contactFields.country || "Not specified" }}</p>
            <p><strong>Client Type:</strong> {{ contactFields.type }}</p>
          </div>
        </div>

        <div class="row mt-5">
          <div class="col-12 text-center">
            <h5 class="list-title mx-auto" style="border: none; border-bottom: 2px solid #5b9446; display: inline-block">Our Address</h5>
            <p class="mt-3" style="line-height: 1.8">AGRIDERA Seeds & Agriculture Ltd.<br />P.O Box 103,<br />Gedera 70750, Israel.<br />Telephone: +972 8 944 9222</p>
          </div>
        </div>
      </div>
    </main>

    <footer class="footer-section">
      <div class="footer-top">
        <div class="container d-flex justify-content-between align-items-center">
          <div class="footer-nav"><router-link to="#">PROFILE</router-link><router-link to="#">MANAGEMENT</router-link><router-link to="#">PRODUCTS</router-link><router-link to="#">R&D</router-link><router-link to="#">LINKS</router-link><router-link to="#">SITEMAP</router-link><router-link to="#">CONTACT</router-link></div>
          <div class="social-icons d-flex">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="19" stroke="#5b9446" stroke-width="2" />
              <path d="M14 15V27H10V15H14ZM12 13.5C10.6 13.5 9.8 12.5 9.8 11.2C9.8 9.9 10.6 9 12 9C13.4 9 14.2 9.9 14.2 11.2C14.2 12.5 13.4 13.5 12 13.5ZM31 27H27V20.5C27 18.9 26.4 17.8 25 17.8C23.8 17.8 23 18.6 22.6 19.4C22.5 19.7 22.5 20.2 22.5 20.6V27H18.5C18.5 27 18.5 16 18.5 15H22.5V16.7C23.1 15.8 24.3 14.8 26.2 14.8C28.8 14.8 31 16.5 31 20.8V27Z" fill="#5b9446" />
            </svg>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container text-center">
          <span class="copyright-text">AGRIDERA SEEDS & AGRICULTURE LTD. © 2020</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: "Contact",
  data() {
    return {
      products: [
        { id: 1, name: "TAG 1000 (TAG 853)", desc: "Tomato Determinate Red Standard Round", image: "/images/tomato1.jpg" },
        { id: 2, name: "TAG 1001 (TAG 855)", desc: "Tomato Determinate Red Standard Round", image: "/images/tomato2.jpg" },
        { id: 3, name: "TAG 1002 (TAG 809)", desc: "Tomato Determinate Red Standard Round", image: "/images/tomato3.jpg" },
        { id: 4, name: "TAG 1003 (TAG 834)", desc: "Tomato Determinate Red Standard Round", image: "/images/tomato4.jpg" },
      ],
      cart: [],
      contactFields: {
        name: "",
        company: "",
        position: "",
        city: "",
        country: "",
        phone: "",
        email: "",
        type: "seed producer",
        other: "",
        interest: "",
      },
      orderSubmitted: false,
    };
  },
  methods: {
    getCart() {
      const savedCartIds = JSON.parse(localStorage.getItem("cart")) || [];
      this.cart = this.products.filter((product) => savedCartIds.includes(product.id));
    },
    removeFromCart(id) {
      this.cart = this.cart.filter((item) => item.id !== id);
      const newCartIds = this.cart.map((item) => item.id);
      localStorage.setItem("cart", JSON.stringify(newCartIds));
    },
    makeOrder() {
      this.orderSubmitted = true;
      this.cart = [];
      localStorage.removeItem("cart");
    },
  },
  mounted() {
    if (!localStorage.getItem("cart")) {
      localStorage.setItem("cart", JSON.stringify([1, 2]));
    }
    this.getCart();
  },
};
</script>
