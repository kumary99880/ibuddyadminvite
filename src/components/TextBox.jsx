import { forwardRef, useEffect, useRef } from 'react';

export default forwardRef(function TextBox({ type = 'text', className = '', isFocused = false, ...props }, ref) {
    const input = ref ? ref : useRef();



    return (
        <input
            {...props}
            type={type}
            className={
                'border-neutral-300 focus-visible::border-[#CE0058] visible::border-[#CE0058] focus-visible::ring-[#CE0058]  focus::ring-[#CE0058] border rounded py-3 px-2 w-full bg-transparent text-sm ' +
                className
            }
            ref={input}
        />
    );
});
