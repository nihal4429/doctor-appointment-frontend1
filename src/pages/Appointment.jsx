import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'

const Appointment = () => {

  const {docId}= useParams()
  const {doctors,currencySymbol}= useAppContext()
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']


  const [docInfo,setDocInfo]= useState(null)
  const [docSlots,setDocSlots]=useState([])
  const [slotIndex,setSlotIndex] = useState(0)
  const [slotTime,setSlotTime] = useState('')
  const fetchDocInfo = async () => {
    const docInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(docInfo)
    
    
  }
  const getAvailableSlots = async () => {
  setDocSlots([])

  //getting current date
  let today = new Date()
  for(let i =0;i<7;i++){
    //getting date with index
    let currentDate = new Date(today)
    currentDate.setDate(today.getDate()+i)

    // setting end time of the date with index
    let endTime = new Date()
    endTime.setDate(today.getDate()+i)
    endTime.setHours(21,0,0,0)

    //setting hours
    if(today.getDate() === currentDate.getDate()){
      // For today, start from current time rounded to next 30-minute slot
      let now = new Date()
      let currentHour = now.getHours()
      let currentMinute = now.getMinutes()
      
      // If current time is before 10 AM, start at 10 AM
      if(currentHour < 10){
        currentDate.setHours(10, 0, 0, 0)
      } else {
        // Round up to next 30-minute slot
        if(currentMinute <= 30){
          currentDate.setHours(currentHour, 30, 0, 0)
        } else {
          currentDate.setHours(currentHour + 1, 0, 0, 0)
        }
      }
    }else{
      // For future days, start at 10 AM
      currentDate.setHours(10, 0, 0, 0)
    }

    let timeSlots = []

    while(currentDate < endTime){
      let formattedTime = currentDate.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
      // add slot to array
      timeSlots.push({
        datetime: new Date(currentDate),
        time: formattedTime
      })

      // increasing current time by 30 minutes
      currentDate.setMinutes(currentDate.getMinutes()+30)
    }
    setDocSlots(prev => ([...prev,timeSlots]))
  }

  }

  useEffect(()=>{
    fetchDocInfo()
  },[doctors,docId])

  useEffect(() =>{
    getAvailableSlots()
  },[docInfo])

  useEffect(() =>{
    console.log(docSlots);
  },[docSlots])

  useEffect(() => {
    // Reset time slot when date changes
    setSlotTime('')
  }, [slotIndex])
  return (
    <div>
      {docInfo ? (
        <div>
          {/* -------- Doctor Details -------*/}
          <div className=' flex flex-cols sm:flex-row gap-4'>
            <div >
              <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt=""/>
            </div>
            <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[80px] sm:mt-0'>
              {/*----------- Doc Info: name, degree, experience ------------*/ }
              <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>{docInfo.name}
                <img className='w-5' src={assets.verified_icon} alt =""/>
              </p>
              <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
                <p>{docInfo.degree}-{docInfo.speciality}</p>
                <button className='py-0.5 px-2 border text-x5 rounded-full'>{docInfo.experience}</button>
              </div>
              {/*------- Doctor About -------- */}
              <div>
                <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>About <img src={assets.info_icon} alt=""/></p>
                <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
              </div>
              <p className='text-gray-500 font-medium mt-4'>
                Appointment fee: <span className='text-gray-600'>{currencySymbol}{docInfo.fees}</span>
              </p>
            </div>
          </div>
          
          {/* --------Booking Slots --------*/}
          <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
            <p>Booking Slots</p>
            <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
              {
                docSlots.length && docSlots.map((item,index)=>(
                  <div onClick={()=> setSlotIndex(index)} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-gray-200'}`} key = {index}>
                    <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                    <p>{item[0] && item[0].datetime.getDate()}</p>
                    </div>
                ))
              }
            </div>
            <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
              {docSlots.length && docSlots[slotIndex].map((item,index)=>(
                <p onClick={()=>setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-primary text-white' : 'text-gray-400 border border-gray-300'}`} key = {index}>
                  {item.time.toLowerCase()}
                </p>
              ))}
              </div>
              <button className='bg-primary text-white tex-sm font-light px-14 py-3 rounded-full my-6 cursor-pointer'>Book an appointment</button>
          </div>
          {/* -------- Listing Related Doctors ---------*/}
          <RelatedDoctors  docId={docId} speciality={docInfo.speciality} />
        </div>
      ) : (
        <div>Loading doctor information...</div>
      )}
    </div>
  )
}

export default Appointment