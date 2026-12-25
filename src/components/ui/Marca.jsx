import logo from "../../assets/logo.png"

export default function Marca () {
    return (
        <span className="inline-flex items-center gap-2 text-xl font-bold">
            <img src={logo} alt="" width="32" height="32" className="h-8 w-8 rounded-lg" />
            <span><span className="text-primary">Punt</span>ero</span>
        </span>
    )
}
