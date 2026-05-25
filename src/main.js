import { createApp, computed, ref } from 'vue';
import { articles, categories, featuredArticles } from './articles.js';
import './styles.css';

const app = {
  setup() {
    const route = ref(window.location.pathname);
    const selectedCategory = ref('All');
    const query = ref('');

    window.addEventListener('popstate', () => {
      route.value = window.location.pathname;
      window.scrollTo({ top: 0, behavior: 'instant' });
    });

    const navigate = (path) => {
      if (route.value === path) return;
      history.pushState({}, '', path);
      route.value = path;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const activeArticle = computed(() => {
      const slug = route.value.replace('/article/', '');
      return articles.find((article) => article.slug === slug);
    });

    const filteredArticles = computed(() => {
      const term = query.value.trim().toLowerCase();
      return articles.filter((article) => {
        const categoryMatch = selectedCategory.value === 'All' || article.category === selectedCategory.value;
        const textMatch =
          !term ||
          article.title.toLowerCase().includes(term) ||
          article.summary.toLowerCase().includes(term) ||
          article.tags.join(' ').toLowerCase().includes(term);
        return categoryMatch && textMatch;
      });
    });

    const pageTitle = computed(() => {
      if (route.value.startsWith('/article/') && activeArticle.value) {
        return `${activeArticle.value.title} | Modern China Lifestyle Guide`;
      }
      if (route.value === '/articles') return '100 China Lifestyle Articles | Modern China Lifestyle Guide';
      return 'Modern China Lifestyle Guide';
    });

    const pageDescription = computed(() => {
      if (activeArticle.value) return activeArticle.value.summary;
      return 'English articles about useful Chinese lifestyle habits that foreign readers may not see at home.';
    });

    return {
      route,
      articles,
      categories,
      featuredArticles,
      selectedCategory,
      query,
      activeArticle,
      filteredArticles,
      pageTitle,
      pageDescription,
      navigate,
    };
  },
  watch: {
    pageTitle: {
      immediate: true,
      handler(title) {
        document.title = title;
      },
    },
    pageDescription: {
      immediate: true,
      handler(description) {
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute('name', 'description');
          document.head.appendChild(meta);
        }
        meta.setAttribute('content', description);
      },
    },
  },
  template: `
    <header class="site-header">
      <button class="brand" @click="navigate('/')">
        <span class="brand-mark">中</span>
        <span>
          <strong>Modern China</strong>
          <small>Lifestyle Guide</small>
        </span>
      </button>
      <nav aria-label="Main navigation">
        <button @click="navigate('/')" :class="{ active: route === '/' }">Home</button>
        <button @click="navigate('/articles')" :class="{ active: route === '/articles' }">Articles</button>
      </nav>
    </header>

    <main v-if="route === '/'" class="home">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Everyday China, explained in English</p>
          <h1>Useful Chinese lifestyle habits the world rarely sees up close.</h1>
          <p>
            Practical stories about food, health routines, city convenience, public spaces,
            family culture, digital services, and small habits that make modern Chinese life efficient.
          </p>
          <div class="hero-actions">
            <button class="primary" @click="navigate('/articles')">Read {{ articles.length }} Articles</button>
            <a href="#featured">Start With Highlights</a>
          </div>
        </div>
        <div class="hero-panel" aria-label="Site statistics">
          <div><strong>{{ articles.length }}</strong><span>English articles</span></div>
          <div><strong>10</strong><span>Lifestyle categories</span></div>
          <div><strong>5 min</strong><span>Average read</span></div>
        </div>
      </section>

      <section class="intro-band">
        <div>
          <h2>Built for international readers</h2>
          <p>
            Each article compares a real Chinese habit with what many visitors may know from abroad,
            then explains why the habit works, how it feels in daily life, and what readers can try.
          </p>
        </div>
        <button @click="navigate('/articles')">Browse All Topics</button>
      </section>

      <section id="featured" class="section">
        <div class="section-heading">
          <p class="eyebrow">Featured</p>
          <h2>High-interest stories for search traffic</h2>
        </div>
        <div class="article-grid">
          <article v-for="article in featuredArticles" :key="article.slug" class="article-card">
            <span>{{ article.category }}</span>
            <h3>{{ article.title }}</h3>
            <p>{{ article.summary }}</p>
            <button @click="navigate('/article/' + article.slug)">Read article</button>
          </article>
        </div>
      </section>

      <section class="section">
        <div class="section-heading">
          <p class="eyebrow">Categories</p>
          <h2>What the site covers</h2>
        </div>
        <div class="category-strip">
          <button v-for="category in categories.slice(1)" :key="category" @click="selectedCategory = category; navigate('/articles')">
            {{ category }}
          </button>
        </div>
      </section>
    </main>

    <main v-else-if="route === '/articles'" class="section article-index">
      <div class="index-header">
        <div>
          <p class="eyebrow">Article Library</p>
          <h1>{{ articles.length }} modern Chinese lifestyle articles</h1>
          <p>Filter by topic or search for a daily-life habit, service, food routine, or cultural practice.</p>
        </div>
        <label class="search">
          <span>Search</span>
          <input v-model="query" type="search" placeholder="tea, delivery, parks, family..." />
        </label>
      </div>

      <div class="filters" aria-label="Article category filters">
        <button
          v-for="category in categories"
          :key="category"
          :class="{ active: selectedCategory === category }"
          @click="selectedCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <div class="article-grid dense">
        <article v-for="article in filteredArticles" :key="article.slug" class="article-card">
          <span>{{ article.category }}</span>
          <h2>{{ article.title }}</h2>
          <p>{{ article.summary }}</p>
          <div class="tags">
            <small v-for="tag in article.tags" :key="tag">{{ tag }}</small>
          </div>
          <button @click="navigate('/article/' + article.slug)">Read article</button>
        </article>
      </div>
    </main>

    <main v-else-if="activeArticle" class="article-page">
      <article>
        <button class="back" @click="navigate('/articles')">Back to articles</button>
        <p class="eyebrow">{{ activeArticle.category }}</p>
        <h1>{{ activeArticle.title }}</h1>
        <p class="dek">{{ activeArticle.summary }}</p>
        <div class="meta">
          <span>{{ activeArticle.readingTime }} min read</span>
          <span v-for="tag in activeArticle.tags" :key="tag">{{ tag }}</span>
        </div>
        <section v-for="section in activeArticle.sections" :key="section.heading">
          <h2>{{ section.heading }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </section>
      </article>
      <aside>
        <h2>Related reads</h2>
        <button
          v-for="article in articles.filter(item => item.category === activeArticle.category && item.slug !== activeArticle.slug).slice(0, 5)"
          :key="article.slug"
          @click="navigate('/article/' + article.slug)"
        >
          {{ article.title }}
        </button>
      </aside>
    </main>

    <main v-else class="section not-found">
      <h1>Article not found</h1>
      <p>The page may have moved. Browse the full library instead.</p>
      <button class="primary" @click="navigate('/articles')">Go to Articles</button>
    </main>

    <footer>
      <strong>Modern China Lifestyle Guide</strong>
      <span>English content about practical Chinese living habits for global readers.</span>
    </footer>
  `,
};

createApp(app).mount('#app');
