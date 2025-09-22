const { defineConfig } = require("@vue/cli-service");
const AutoImport = require("unplugin-auto-import/webpack");
const Components = require("unplugin-vue-components/webpack");
const { ElementPlusResolver } = require("unplugin-vue-components/resolvers");

module.exports = defineConfig({
  transpileDependencies: true,

  // 关闭 ESLint 校验（如果需要可设为 true）
  lintOnSave: false,

  configureWebpack: {
    plugins: [
      // 自动导入 Vue、Vue Router、Pinia、Element Plus API
      AutoImport({
        resolvers: [ElementPlusResolver()],
      }),
      // 自动注册 Element Plus 组件
      Components({
        resolvers: [ElementPlusResolver()],
      }),
    ],
  },

  devServer: {
    proxy: {
      "/api": {
        target: "http://localhost:6688", // 后端接口地址
        changeOrigin: true, // 开启跨域
        ws: true, // 代理 websockets
        pathRewrite: {
          "^/api": "", // 去掉 /api 前缀
        },
      },
    },
  },
});
