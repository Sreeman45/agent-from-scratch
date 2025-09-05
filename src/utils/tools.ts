import axios from 'axios'
import dotenv from 'dotenv'
dotenv.config()
const whether_api=process.env.WHETHER_API
console.log(whether_api)
export const call_whether=async(location:string)=>{
    console.log("calling whether tool...")
    try{
   const whetherData=await axios.get(`https://api.weatherapi.com/v1/current.json?key=${whether_api}&q=${location}&aqi=yes`)
   const celcius=whetherData.data.current.temp_c
   return `the whether at ${location} is ${celcius} degree celcius`
    }
    catch(err){
        console.log(err)
    }
}
export const book_appointment=(date:string,email:string)=>{
   console.log("calling whether tool...")
   return `the appointment is booked`
}