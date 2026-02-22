//https://nitro.unjs.io/config
export default defineNitroConfig({
  srcDir: "server",
  devStorage: {
    db: {
      driver: "fs",
      base: "./data",
    },
  },
  routeRules: {
    // "/**": {
    //   cache: { maxAge: 10, swr: true, headersOnly: true },
    // },
  },
  serverAssets: [
    {
      baseName: "my",
      dir: "./my",
    },
  ],
  runtimeConfig: {
    api: "api",
    dbUri: process.env.DB_URL
  },
  experimental: {
    tasks: true,
    websocket: true,
  },
  publicAssets: [
    {
      baseURL: "images",
      dir: "public",
      maxAge: 60 * 60,
    },
  ],
  scheduledTasks: {
    "25 12 * * *": "payload",
  },
  compressPublicAssets: { gzip: true, brotli: false },
});
