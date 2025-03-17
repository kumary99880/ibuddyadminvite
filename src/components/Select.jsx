

export default function Select({children,className,...props}){
    return (
       <select 
       
       {...props}
        className={`block border-gray-300 px-2 border  focus:border-[#CE0058] focus:ring-[#CE0058] rounded h-12 w-full bg-transparent text-sm `+className}>
         {children}
       </select>
    )
}