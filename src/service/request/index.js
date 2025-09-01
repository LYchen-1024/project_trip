import axios from 'axios'

import { BASE_URL, TIMEOUT } from './config'
import useMainStore from '@/stores/modules/main'
import { storeToRefs } from 'pinia'

const mainStore = useMainStore()
const { requesting } = storeToRefs(mainStore)

class LRequest {
  constructor(baseURL, timeout=TIMEOUT) {
    this.instance = axios.create({
      baseURL,
      timeout
    })

    // 请求拦截器，做一个加载动画
    this.instance.interceptors.request.use(config => {
      requesting.value = true
      return config
    },err => {
      return err
    })
    
    // 响应拦截器
    this.instance.interceptors.response.use(config => {
      requesting.value = false
      return config
    },err => {
      requesting.value = false
      return err
    })
  }

  request(config) {
    // requesting.value = true
    return new Promise((resolve, reject) => {
      this.instance.request(config).then(res => {
        resolve(res.data)
        // requesting.value = false
      }).catch(err => {
        reject(err)
        // requesting.value = false
      })
    })
  }

  get(config) {
    return this.request({ ...config, method: "get" })
  }

  post(config) {
    return this.request({ ...config, method: "post" })
  }
}

export default new LRequest(BASE_URL, TIMEOUT)


