const Task=require("../models/Task");


exports.create=async(req,res)=>{


const task=
await Task.create({
...req.body,
UserId:req.user.id
});


res.json(task);

}



exports.getAll=async(req,res)=>{


const tasks=
await Task.findAll({
where:{
UserId:req.user.id
}
});


res.json(tasks);

}



exports.update=async(req,res)=>{


await Task.update(
req.body,
{
where:{
id:req.params.id,
UserId:req.user.id
}
});


res.json("Updated");

}




exports.delete=async(req,res)=>{


await Task.destroy({

where:{
id:req.params.id,
UserId:req.user.id
}

});


res.json("Deleted");


}