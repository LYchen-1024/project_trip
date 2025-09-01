import LRequest from '@/service/request'

export function getCityAll(){
  return  LRequest.get({
    url:"/city/all"
  })
}