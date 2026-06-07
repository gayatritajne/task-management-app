import {useState} from "react";
import api from "../api";
import {useNavigate, Link} from "react-router-dom";


export default function Login(){


const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [loading,setLoading]=useState(false);
const [error,setError]=useState("");

const nav = useNavigate();



async function login(){


try{


setLoading(true);
setError("");


const res =
await api.post(
"/auth/login",
{
email,
password
}
);



localStorage.setItem(
"token",
res.data.token
);


nav("/dashboard");


}
catch(err){


console.log(
"LOGIN ERROR:",
err.response?.data
);


setError(
err.response?.data?.message ||
"Invalid email or password"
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

✓

</div>



<h1 className="
text-3xl
font-bold
text-gray-800
mt-4
">

Task Manager

</h1>


<p className="
text-gray-500
mt-2
">

Login to manage your tasks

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






<label className="
text-sm
font-medium
text-gray-700
">

Email

</label>


<input

className="
w-full
mt-2
mb-5
border
border-gray-300
rounded-xl
p-3
focus:outline-none
focus:ring-2
focus:ring-green-500
"

placeholder="Enter your email"

value={email}

onChange={
e=>setEmail(e.target.value)
}

/>






<label className="
text-sm
font-medium
text-gray-700
">

Password

</label>


<input


className="
w-full
mt-2
mb-6
border
border-gray-300
rounded-xl
p-3
focus:outline-none
focus:ring-2
focus:ring-green-500
"


placeholder="Enter your password"

type="password"

value={password}

onChange={
e=>setPassword(e.target.value)
}

/>






<button

onClick={login}

disabled={loading}


className="
w-full
bg-green-600
hover:bg-green-700
text-white
py-3
rounded-xl
font-semibold
transition
shadow-lg
"


>


{

loading
?
"Logging in..."
:
"Login"

}


</button>





<p className="
text-center
text-gray-500
mt-6
">


Don't have an account?


<Link

to="/register"

className="
text-green-600
font-semibold
ml-2
"

>

Register

</Link>


</p>





</div>


</div>


)

}