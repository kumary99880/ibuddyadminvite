export default function PrimaryButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center px-5 py-3 cursor-pointer bg-[#CE0058] border border-transparent rounded font-semibold text-xs text-white uppercase tracking-widest hover:bg-[#CE005890] focus:bg-[#CE0058] active:bg-[#CE0058] focus:outline-none focus:ring-0 focus:ring-[#CE0058] focus:border-none  focus:ring-offset-0 transition ease-in-out duration-150 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
