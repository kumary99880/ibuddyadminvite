import { forwardRef, useEffect, useRef } from 'react';

export default forwardRef(function TextInput({ type = 'text', className = '', isFocused = false, ...props }, ref) {
    const input = ref ? ref : useRef();

    useEffect(() => {
        if (isFocused) {
            input.current.focus();
        }
    }, []);

    return (
        <textarea
            {...props}
            type={type}
            className={
                ' w-full border-gray-300 focus:border-blue-600 focus:ring-blue-600 rounded-md shadow-sm text-sm placeholder-slate-400 ' +
                className
            }
            ref={input}
        >
        </textarea>
    );
});
