const router = require("express").Router();

const Student = require("../models/Student");


router.post("/", async(req,res)=>{
    try{

        const student = await Student.create(req.body);

        res.status(201).json(student);

    }catch(err){
        res.status(400).json({message:err.message});
    }
});


router.get("/", async(req,res)=>{

    const students = await Student.find();

    res.status(200).json(students);
});


router.get("/:id", async(req,res)=>{

    try{

        const student = await Student.findById(req.params.id);

        if(!student){
            return res.status(404).json({message:"Not found"});
        }

        res.json(student);

    }catch(err){
        res.status(400).json({message:err.message});
    }
});


router.put("/:id", async(req,res)=>{

    try{

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true, runValidators:true}
        );

        res.json(student);

    }catch(err){
        res.status(400).json({message:err.message});
    }
});


router.delete("/:id", async(req,res)=>{

    await Student.findByIdAndDelete(req.params.id);

    res.json({
        message:"Deleted"
    });
});


router.get("/topper/data", async(req,res)=>{

    const topper = await Student.findOne().sort({marks:-1});

    res.json(topper);
});

module.exports = router;