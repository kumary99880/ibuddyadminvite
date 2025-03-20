import React, { useEffect } from 'react'
import TableHead from '../components/TableHead';
import Variant from './components/Variant';
import { toast } from 'react-toastify';
import axios from 'axios';

export default function VariantsIndex() {

    const [variants,setVariants] = React.useState([]);


    const getVariants=async()=>{
        try {
            const response=await axios.get('https://backend.imergebuddy.com/admin/gift-card-variants',{
                headers:{
                   Authorization:'Bearer '+localStorage.getItem('token')
                }
            })
            const jsonRes=response.data
            console.log('variants',jsonRes)
            if(jsonRes.success){
                setVariants(jsonRes.data)
            }
        }
        catch (error) {
            console.error(error)
        }
    }


    useEffect(()=>{
        getVariants()
    },[])
  return (
    <div>
         <div className='bg-white mt-4'>
        <table className='w-full'>
          <thead>
            <TableHead>Title</TableHead>
            <TableHead>Brand</TableHead>


            <TableHead>Price</TableHead>
            <TableHead>Points</TableHead>

            <TableHead>Actions</TableHead>


          </thead>

          <tbody>
            {
              variants.map((item,index)=>{
                return <Variant  onEdit={()=>{
                    toast.success('Updated Successfully')
                }} variant={item} index={index}></Variant>;
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}
