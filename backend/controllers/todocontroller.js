const todo=require('../models/todomodel')

const createtodo = async (req,res)=>{
    const{task,status,priority}=req.body

    if(!task || !priority){
    return res.status(400).json({
        success:false,
        message:'task and priority are required'
    })
}

const newTodo = new todo({
    task:task,
    priority:priority,
    path : req.file.path
})

newTodo.save()

res.status(201).json({
    success:true,
    message:'todo created successfully',
})
}

const getalltodos=async(req,res)=>{
    try {
         let data=await todo.find({})
    res.status(200).json({
        success:true,
        message:'todos fetched successfully',
        data:data
    })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            error:error
        })
        
    }
   
}

const tododelete=async(req,res)=>{
    const { id } = req.params;
    let data= await todo.findByIdAndDelete(id)
    res.json({
        success: true,
        message: 'todo deleted successfully'
    })
}

const todoupdate=async(req,res)=>{
    const { id } = req.params;
    let data = await todo.findByIdAndUpdate({_id: id}, req.body)
    res.json({
        success: true,
        message: 'todo updated successfully',
    })
}


module.exports={createtodo,getalltodos,tododelete,todoupdate}