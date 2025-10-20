import axios from "axios"
import commonAPI from "./commonAPI"
import BASEURL from "./serverURL"


//add
export const addSpotAPI = async (reqBody)=>{
return await commonAPI("POST",`${BASEURL}/all-touristspot`,reqBody)
}

//get

export const getSpotAPI = async (id)=>{
return await commonAPI("GET",`${BASEURL}/all-touristspot/${id}`,{})
}

//get all
export const getAllSpotAPI = async ()=>{
    return await commonAPI("GET",`${BASEURL}/all-touristspot`)
}
//update/edit

export const updateSpotAPI = async (id,reqBody)=>{
    return await commonAPI("PUT" ,`${BASEURL}/all-touristspot/${id}`,reqBody)

}
//delete

export const deleteSpotAPI = async (id)=>{
    return await commonAPI("delete",`${BASEURL}/all-touristspot/${id}`)
}

