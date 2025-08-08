import React, { useRef, useState } from 'react'

export default function FileUploader({ defImage = null, onChange }) {

    const [selImageUrl, setSelImageUrl] = useState(defImage);


    const inputRef = useRef();

    return (

        <div>

            <div
                onClick={() => {
                    inputRef.current.click();
                }}
                className='"flex h-24 w-full border-neutral-300 justify-center items-center flex text-xs rounded-md  border border-input bg-transparent px-3 py-1 cursor-pointer shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-100'
            >

                {
                    selImageUrl == null ? 'Select an image' :
                        <img className='h-20' src={selImageUrl}></img>
                }
            </div>
            <input type='file' className='hidden' ref={inputRef}
                onChange={(e) => {
                    onChange(e.target.files[0]);
                    setSelImageUrl(URL.createObjectURL(e.target.files[0]));

                }}

            ></input>
        </div>
    )
}
