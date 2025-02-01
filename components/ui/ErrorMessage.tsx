

export default function ErrorMessage({ children }: { children: React.ReactNode }) {
    return (
        <p className="text-center bg-rose-500 text-white font-bold p-2 uppercase text-xs">{children}</p>
    );
}