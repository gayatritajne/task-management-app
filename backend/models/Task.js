const {DataTypes}=require("sequelize");
const db=require("../config/db");
const User=require("./User");


const Task=db.define("Task",{

title:{
type:DataTypes.STRING
},

description:{
type:DataTypes.STRING
},

status:{
type:DataTypes.STRING,
defaultValue:"Pending"
}

});


User.hasMany(Task);
Task.belongsTo(User);


module.exports=Task;