
"use client";
import React, { useEffect, useState } from 'react'
import { getProductList } from '@/app/service/service'

const useGetData = () => {

  const [data, setData] = useState();
  useEffect(() => {
    const getData = async () => {
      setData(await getProductList(''))
    }

    getData()
  })
  return data
}

export {useGetData}