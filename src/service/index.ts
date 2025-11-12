import axios, { Axios } from 'axios'

import type {
  AxiosRequestConfig,
  AxiosInstance,
  AxiosResponse,
  AxiosError,
  InternalAxiosRequestConfig
} from 'axios'

import { log } from 'console';

const BASE_URL = "http://codercba.com:9060/music-next/api";
const TIME_OUT = 1000 * 60;

class MYQuest {
  instance: AxiosInstance;
  constructor(config: AxiosRequestConfig) {
    this.instance = axios.create(config)

    // 添加全局请求拦截器
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        log('请求的拦截成功')
        return config
      },
      (error: AxiosError) => {
        return Promise.reject(error)
      }
    )

    // 添加全局相应拦截器
    this.instance.interceptors.response.use(
      (res: AxiosResponse) => {
        log('响应的拦截成功')
        return res.data
      },
      (error: AxiosError) => {
        return Promise.reject(error)
      }
    )
  }
  // 公共请求的方法
  async request<T= unknown>(config: AxiosRequestConfig): Promise<T> {
    try {
      const res = await this.instance.request<T>(config)
      return res.data
    }
      catch (error) {
        throw error
      }
  }
  
  get<T = unknown>(url: string, params?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ url, params, method: "GET" });
  }

  post<T = unknown>(url: string, data?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ url, data, method: "POST" });
  }
}

const myQuest = new MYQuest({
    baseURL: BASE_URL,
    timeout: TIME_OUT
})

export default myQuest
