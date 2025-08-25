"use client"
import React from 'react'
import Tmdb from '@/src/api/tmdb'

const fetchPopular = async() => {
 try {
    const res = await Tmdb.get("/tv/popular")
    return res.data.results
 } catch (error) {
    console.log(error)
 }
}

export default fetchPopular