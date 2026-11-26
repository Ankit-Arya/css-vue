<template>
  <div class="not-found">
    <h1>404</h1>
    <h2>Page Not Found</h2>
    <p>The page you are looking for doesn't exist.</p>

    <router-link to="/">
      Go to Dashboard
    </router-link>
  </div>
</template>

<style scoped>
.not-found {
    text-align: center;
    padding: 100px 20px;
}

h1 {
    font-size: 80px;
    margin: 0;
}

h2 {
    margin: 10px 0;
}
</style>