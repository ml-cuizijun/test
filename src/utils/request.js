/* 
    对 axios 网络请求方法进行二次封装
*/

import axios from "axios";
import qs from "querystring";

// 新建 axios 实例
const instance = axios.create({
  baseURL:
    process.env.NODE_ENV === "production"
      ? process.env.VUE_APP_BASE_API
      : "",
  timeout: 20000, // 超时时间 5s
});

// 请求拦截器
instance.interceptors.request.use(
  function (config) {
    // post 请求参数序列化
    if (config.method === "post" && config.headers["Content-Type"] !== "multipart/form-data") {
      config.data = qs.stringify(config.data);
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

// 响应拦截器
instance.interceptors.response.use(
  function (response) {
    // 正常响应
    return response;
  },
  function (error) {
    console.error("请求出错：", error);

    if (error.response) {
      // 有响应（服务器返回了错误码）
      const { status, statusText } = error.response;
      errorHandle(status, statusText);
    } else {
      // 没有响应（请求未到达服务器）
      console.error("网络错误或请求未到达服务器:", error.message);
    }

    return Promise.reject(error);
  }
);

// 错误状态处理
function errorHandle(status, info) {
  switch (status) {
    case 400:
      console.error("400 - 请求报文有语法错误");
      break;
    case 401:
      console.error("401 - 未经许可，需要认证");
      break;
    case 403:
      console.error("403 - 服务器拒绝访问");
      break;
    case 404:
      console.error("404 - 找不到请求的资源");
      break;
    case 500:
      console.error("500 - 服务器错误");
      break;
    case 503:
      console.error("503 - 服务器超负载或维护中");
      break;
    case 504:
      console.error("504 - 网关超时");
      break;
    default:
      console.error(info || "未知错误");
      break;
  }
}

export default instance;
