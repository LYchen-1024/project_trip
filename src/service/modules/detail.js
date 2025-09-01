import LRequest from '@/service/request'

export function getDetailInfos(houseId){
  return LRequest.get({
    url:"/detail/infos",
    params:{  //传入参数
      houseId
    }
  })
}