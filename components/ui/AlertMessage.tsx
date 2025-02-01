

type AlertMessageProps = {
    children: React.ReactNode
    error?: boolean
    className?: string
}
export default function AlertMessage({ children, error, className }: AlertMessageProps) {
    const typeClassName = error ? "bg-rose-500" : "bg-emerald-500";
    
    return (
        <p className={`text-center text-white font-bold p-3 uppercase text-sm ${typeClassName} ${className && className}`}>{children}</p>
    );
}