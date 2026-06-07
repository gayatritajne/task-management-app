import {useEffect,useState} from "react";
import api from "../api";


export default function Dashboard(){


const [tasks,setTasks]=useState([]);
const [title,setTitle]=useState("");
const [editId,setEditId]=useState(null);
const [loading,setLoading]=useState(false);



const config={
headers:{
Authorization:localStorage.getItem("token")
}
};



async function load(){

const res =
await api.get("/tasks",config);

setTasks(res.data);

}



async function saveTask(){


if(!title.trim()) return;


if(editId){


await api.put(
"/tasks/"+editId,
{
title,
description:"Updated Task"
},
config
);


setEditId(null);


}
else{


await api.post(
"/tasks",
{
title,
description:"New Task"
},
config
);


}


setTitle("");

load();


}





function editTask(task){


setTitle(task.title);

setEditId(task.id);


}





async function remove(id){


await api.delete(
"/tasks/"+id,
config
);


load();

}




function logout(){

localStorage.removeItem("token");

window.location.href="/";

}




useEffect(()=>{

load();

},[]);



return (


<div className="
min-h-screen
bg-gradient-to-br
from-green-500
via-teal-500
to-blue-600
p-6
">


<div className="
max-w-5xl
mx-auto
bg-white
rounded-3xl
shadow-2xl
p-8
">


<div className="
flex
justify-between
items-center
mb-8
">


<div>

<h1 className="
text-4xl
font-bold
text-gray-800
">

Task Dashboard

</h1>

<p className="text-gray-500">

Manage your tasks

</p>


</div>


<button

onClick={logout}

className="
bg-red-500
text-white
px-5
py-2
rounded-xl
"

>

Logout

</button>


</div>




<div className="flex gap-3 mb-8">


<input

className="
flex-1
border
rounded-xl
p-3
outline-none
focus:ring-2
focus:ring-green-500
"

placeholder="Enter task"

value={title}

onChange={
e=>setTitle(e.target.value)
}

/>



<button

onClick={saveTask}

className="
bg-green-600
text-white
px-6
rounded-xl
"

>

{
editId
?
"Update"
:
"Add Task"
}


</button>



{
editId &&

<button

onClick={()=>{

setEditId(null);
setTitle("");

}}

className="
bg-gray-400
text-white
px-5
rounded-xl
"

>

Cancel

</button>

}



</div>





<div className="space-y-4">


{
tasks.length===0 ?

<div className="text-center text-gray-400">

No tasks available

</div>


:


tasks.map(task=>(


<div

key={task.id}

className="
bg-gray-50
border
rounded-2xl
p-5
flex
justify-between
items-center
"


>


<div>


<h2 className="
font-bold
text-xl
">

{task.title}

</h2>


<p className="text-gray-500">

{task.description}

</p>



<span className="
inline-block
mt-2
bg-green-100
text-green-700
px-3
py-1
rounded-full
text-sm
">

{task.status}

</span>


</div>





<div className="flex gap-3">


<button

onClick={()=>editTask(task)}

className="
bg-blue-100
text-blue-600
px-4
py-2
rounded-xl
"

>

Edit

</button>



<button

onClick={()=>remove(task.id)}

className="
bg-red-100
text-red-600
px-4
py-2
rounded-xl
"

>

Delete

</button>



</div>


</div>


))

}


</div>



</div>


</div>


)

}