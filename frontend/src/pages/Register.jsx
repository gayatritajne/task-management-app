import {useState} from "react";
import api from "../api";
import {Link, useNavigate} from "react-router-dom";


export default function Register(){


const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [loading,setLoading]=useState(false);
const [error,setError]=useState("");

const nav = useNavigate();



async function submit(){


try{


setLoading(true);
setError("");


await api.post(
"/auth/register",
{
name,
email,
password
}
);


alert("Registered successfully");


nav("/");


}catch(err){


console.log(
"REGISTER ERROR:",
err.response?.data
);


setError(
err.response?.data?.message ||
"Registration failed"
);


}
finally{

setLoading(false);

}


}



return (


<div className="
min-h-screen
bg-gradient-to-br
from-green-500
via-teal-500
to-blue-600
flex
items-center
justify-center
px-4
">


<div className="
bg-white
w-full
max-w-md
rounded-3xl
shadow-2xl
p-8
">


<div className="text-center mb-8">


<div className="
mx-auto
w-16
h-16
rounded-full
bg-green-600
flex
items-center
justify-center
text-white
text-3xl
font-bold
">

+

</div>


<h1 className="
text-3xl
font-bold
text-gray-800
mt-4
">

Create Account

</h1>


<p className="text-gray-500 mt-2">

Join Task Manager

</p>


</div>



{
error &&

<div className="
bg-red-100
text-red-600
p-3
rounded-xl
mb-5
text-center
">

{error}

</div>

}



<label className="text-sm font-medium">
Full Name
</label>


<input

className="
w-full
mt-2
mb-4
border
rounded-xl
p-3
focus:outline-none
focus:ring-2
focus:ring-green-500
"

placeholder="Enter your name"

value={name}

onChange={
e=>setName(e.target.value)
}

/>



<label className="text-sm font-medium">
Email
</label>


<input

className="
w-full
mt-2
mb-4
border
rounded-xl
p-3
focus:outline-none
focus:ring-2
focus:ring-green-500
"

placeholder="Enter email"

value={email}

onChange={
e=>setEmail(e.target.value)
}

/>




<label className="text-sm font-medium">
Password
</label>


<input

className="
w-full
mt-2
mb-6
border
rounded-xl
p-3
focus:outline-none
focus:ring-2
focus:ring-green-500
"

placeholder="Create password"

type="password"

value={password}

onChange={
e=>setPassword(e.target.value)
}

/>




<button

onClick={submit}

disabled={loading}

className="
w-full
bg-green-600
hover:bg-green-700
text-white
py-3
rounded-xl
font-semibold
shadow-lg
transition
"

>


{
loading
?
"Creating Account..."
:
"Register"
}


</button>




<p className="
text-center
text-gray-500
mt-6
">


Already have account?


<Link

to="/"

className="
text-green-600
font-semibold
ml-2
"

>

Login

</Link>


</p>


</div>


</div>


)

}