import Image from "next/image";

export default function Logo() {
    return (
        <Image src={"/logo.svg"} width={0} height={0} className="w-full" alt="Logo CashTrackr" priority/>
    );
}