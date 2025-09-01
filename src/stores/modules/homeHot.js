import { defineStore } from "pinia"
import { getHot, getCategoriesData, getRecoHouseList } from "@/service/modules/homeHot"

const useHomeStore = defineStore("home",{
  state:() => ({
    allHots:{},
    categoriesData:{},
    recoHouseList:[],
    currentPage:1

  }),
  
  actions:{
    async fetchHotData(){
      const res = await getHot()
      this.allHots = res.data
    },

    async fetchCategoriesData(){
      const res = await getCategoriesData()
      this.categoriesData = res.data
    },

    async fetchRecoHouseList(){
      const res = await getRecoHouseList(this.currentPage++)
      this.recoHouseList.push(...res.data) //往里添加数据，请求一次加一次
    }
  }
})

export default useHomeStore