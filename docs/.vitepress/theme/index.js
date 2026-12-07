import DefaultTheme from "vitepress/theme";
import { h } from "vue";
import Star from "../../../components/Star.vue";
import Foot from "../../../components/Foot.vue";
import NewsletterAd from "../../../components/NewsletterAd.vue";

export default {
  ...DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      "aside-ads-before": () => h(NewsletterAd),
    });
  },
  enhanceApp({ app }) {
    app.component("star", Star);
    app.component("foot", Foot);
  },
};
