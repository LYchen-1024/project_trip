import LRequest from '@/service/request'

export function getHot(){
  return  LRequest.get({
    url:"/home/hotSuggests"
  })
}

export function getCategoriesData(){
  return LRequest.get({
    url:"/home/categories"
  })
}

export function getRecoHouseList(currentPage){
    return LRequest.get({
      url:"/home/houselist",
      params:{
        page:currentPage
      }
    })
}