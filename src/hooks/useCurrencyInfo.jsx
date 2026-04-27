import { useState, useEffect } from 'react'

export default function useCurrencyinfo(currency){
  const [data, setData] = useState({})
  useEffect(()=>{
    fetch(`https://v6.exchangerate-api.com/v6/9fe4c8be1b9e001395df0c69/latest/${currency}`)
    .then(res=> res.json())
    .then(res=> setData(res.conversion_rates))
  }, [currency])
  return data;
}