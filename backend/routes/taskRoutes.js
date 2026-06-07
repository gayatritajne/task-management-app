const router=require("express").Router();

const auth=require("../middleware/auth");

const {
create,
getAll,
update,
delete:remove
}=require("../controllers/taskController");


router.post("/",auth,create);

router.get("/",auth,getAll);

router.put("/:id",auth,update);

router.delete("/:id",auth,remove);



module.exports=router;