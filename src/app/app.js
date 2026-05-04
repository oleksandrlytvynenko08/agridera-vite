import { createApp } from "vue";
import { router } from "./router.js";

const main = {
  data() {
    return {
      title: "Affiliate Dashboard",
    };
  },
};

const app = createApp(main);
app.use(router);
app.mount("#content");
