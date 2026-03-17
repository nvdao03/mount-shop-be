module.exports = {
  apps: {
    name: 'mount-shop-be',
    script: 'dist/index.js',
    env: {
      NODE_ENV: 'development',
      TEN_BIEN: 'Gia tri'
    },
    env_production: {
      NODE_ENV: 'production'
    }
  }
}
