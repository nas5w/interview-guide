<script setup>
defineProps({
  featured: Boolean,
});
</script>

<template>
  <section
    :class="{ 'newsletter-ad': !featured }"
    aria-label="Well Defined newsletter"
  >
    <h2 class="newsletter-ad__title">
      {{ featured ? "Stay ahead of a changing industry" : "Well Defined" }}
    </h2>
    <p v-if="featured" class="newsletter-ad__description">
      Getting the job is just the beginning. Well Defined is a free weekly
      newsletter exploring software engineering practices, organizational dynamics,
      and how to stay relevant in the age of AI.
    </p>
    <p v-else class="newsletter-ad__description">
      A free weekly newsletter on software engineering, how teams work, and
      staying relevant in the age of AI.
    </p>
    <iframe
      v-if="featured"
      class="newsletter-ad__embed"
      src="https://welldefined.substack.com/embed"
      title="Subscribe to Well Defined"
      height="320"
      loading="lazy"
    ></iframe>
    <a
      v-else
      class="newsletter-ad__subscribe"
      href="https://welldefined.substack.com/"
    >
      Subscribe to Well Defined <span aria-hidden="true">↗</span>
    </a>
  </section>
</template>

<style scoped>
.newsletter-ad {
  margin-top: 24px;
  padding: 16px;
  border: 1px solid #30716a;
  border-top: 3px solid #70eac0;
  border-radius: 12px;
  background:
    repeating-radial-gradient(
      circle at 108% -12%,
      transparent 0 17px,
      rgb(143 246 214 / 10%) 18px 19px,
      transparent 20px 25px
    ),
    linear-gradient(145deg, #174b46, #102e31 60%, #10272b);
  color: #f5fffc;
}

.newsletter-ad .newsletter-ad__title {
  max-width: 20ch;
  margin: 0;
  padding: 0;
  border: 0;
  color: inherit;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.newsletter-ad .newsletter-ad__description {
  max-width: 52ch;
  margin: 10px 0 16px;
  color: #d6ede6;
  font-size: 13px;
  line-height: 1.55;
}

.newsletter-ad .newsletter-ad__subscribe {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 6px;
  background: #91f2cf;
  color: #102e31;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.25;
  text-decoration: none;
}

.newsletter-ad__embed {
  display: block;
  width: 100%;
  border: 1px solid #eee;
  background: white;
}

.newsletter-ad .newsletter-ad__subscribe:hover {
  background: #bbffe5;
  color: #102e31;
  text-decoration: none;
}

.newsletter-ad .newsletter-ad__subscribe:focus-visible {
  outline: 2px solid #f5fffc;
  outline-offset: 3px;
}
</style>
