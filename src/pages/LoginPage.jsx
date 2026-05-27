import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"


const LoginPage = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState("")

    const { login } = useContext(AuthContext)
    console.log("login", login )
    const navigate = useNavigate()

    const submit = (e) => {
        e.preventDefault()

        if (!email || !password) {
            return setError("All field are required")
        }
        const success = login(email, password)
        if (success) {
            navigate('/dashboard')
        }
        else {
            setError('Invalid credentials')
        }
    }

    return (
        <>
            <div className="text-red">
                <form onSubmit={submit}
                    className="p-5 shadow w-80">
                    <h1 className=" text-lg">Login</h1>


                    <input className="border p-2 w-full mb-3" type='text' placeholder="email" onChange={(e) => setEmail(e.target.value)} />

                    <input className="border p-2 w-full mb-3" type='password' placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
                    <p className="text-red-500">
                        {error}
                    </p>

                    <button className="bg-blue-500 text-white px-4 py-2" >
                        Login
                    </button>
                </form>




            </div>
        </>
    )

}

export default LoginPage;
