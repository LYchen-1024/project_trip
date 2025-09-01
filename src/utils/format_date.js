import dayjs from "dayjs";

export function formatMD(date,formatStr = "MM月DD日"){
  return dayjs(date).format(formatStr)
}

export function getDiffDate(startDay,endDay){
  return dayjs(endDay).diff(startDay,"day")
}
