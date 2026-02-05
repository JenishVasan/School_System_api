const bcrypt = require("bcrypt");
const usermodel = require("../models/usermodel");
const {standardModel} = require("../models/standard")
const {subjectModel} = require("../models/subject")
const { generateToken } = require("../utils/jwt");
const {attendenceModel} = require("../models/attendance")
const register = async (req, res) => {
    try {
        const { username, email, firstname, lastname, password } = req.body;

        if (!username || !email || !firstname || !lastname || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const existingUser = await usermodel.findOne({ username });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        const existingEmail = await usermodel.findOne({ email });

        if (existingEmail) {
            return res.status(400).json({ message: "Email already exists" })
        }

        const hashedPassword = bcrypt.hashSync(password, 10);
        const user = await usermodel.create({ username, firstname, lastname, email, password: hashedPassword });

        return res.status(200).json({ message: "User registered successfully", data: user })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const user = await usermodel.findOne({ username });

        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid password" })
        }

        const token = generateToken({ id: user.id, role: user.role });

        return res.status(200).json({ message: "User logged in successfully", token: token })
        
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const AdminDashboard = async (req, res) => {
    try {
        return res.status(200).json({ message: "AdminDashboard" })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
const TeacherDashboard = async (req, res) => {
    try {
        return res.status(200).json({ message: "teacherDashboard" })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const StudentDashboard = async (req, res) => {
    try {
        return res.status(200).json({ message: "studentDashboard" })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const admincontroller = async (req, res) => {
    try {
        return res.status(200).json({ message: "Admin" })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const teachercontroller = async (req, res) => {
    try {
        return res.status(200).json({ message: "Teacher" })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const studentcontroller = async (req, res) => {
    try {
        return res.status(200).json({ message: "Student" })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const createteacher = async (req,res)=>{
    try{
        const {firstname,lastname,username,email,password ,subject} = req.body;

        if(!firstname || !lastname || !username || !email || !password || !subject){
            return res.status(400).json({message:"All fields are required"})
        }
        
        const existingUser = await usermodel.findOne({username});

        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }

        const existingEmail = await usermodel.findOne({email});

        if(existingEmail){
            return res.status(400).json({message:"Email already exists"})
        }
        const subjectArray = subject.split(" ")
        console.log("subjectArray :", subjectArray[0])

        const checkSubject =async ()=>{
             
            for(let i = 0 ; i < subjectArray.length; i++){

                const isSubject = await subjectModel.findOne({name : subjectArray[i]})
                console.log("isSubject running" , isSubject)
    
                if(!isSubject){
                    console.log("this subject not found in Db")
                    return false 
                }
                
            }
            return true
        }
        
        if(!(await checkSubject())){
            return res.json({"massage" : "subject not found"})
        }

        const subjectIDArray =[];

        for(let i =0 ; i < subjectArray.length ; i++){
             const subject =  await subjectModel.findOne({name : subjectArray[i]})
            subjectIDArray.push(subject._id)
        }

        const hashedPassword = bcrypt.hashSync(password,10);
        const user = await usermodel.create({firstname,lastname,username,email,password:hashedPassword , role:'teacher' ,"subject" : subjectIDArray});

        return res.status(200).json({message:"teacher registered successfully",data:user})
    }catch(error){
        return res.status(500).json({message:error.message});
    }
}

const createstudent = async (req,res)=>{
    try{
        const {firstname,lastname,username,email,password , standard} = req.body;

        if(!firstname || !lastname || !username || !email || !password || !standard){
            return res.status(400).json({message:"All fields are required"})
        }

        const existingUser = await usermodel.findOne({username});

        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }
        

        const existingEmail = await usermodel.findOne({email});

        if(existingEmail){
            return res.status(400).json({message:"Email already exists"})
        }
        const isStandard = await standardModel.findOne({standard})
        const standardId = isStandard._id 
        const hashedPassword = bcrypt.hashSync(password,10);

        const user = await usermodel.create({firstname,lastname,username,email,password:hashedPassword,role:"student" ,standard_id : standardId });

        return res.status(200).json({message:"student registered successfully",data:user})
    }catch(error){
        return res.status(500).json({message:error.message});
    }
}

const viewAllStudent = async (req,res)=>{
    try{
        
        const users = await usermodel.find({role:"student"}).select("-password");
        
        const students  = []

        if(!users){
            return res.json({"massage" : "no student found"})
        }

        users.forEach(e=>{
            if(e.isDeleted == false){
                students.push(e)
            }
        })

        return res.status(200).json({message:"students",data:students})

    }catch(error){
        return res.status(500).json({message:error.message});
    }
}

const viewteacher = async (req,res)=>{
    try{
        const users = await usermodel.find({role:"teacher"}).select("-password");
        return res.status(200).json({message:"teachers",data:users})
    }catch(error){
        return res.status(500).json({message:error.message});
    }
}

const deletestudent = async (req,res)=>{
    try{
        const {id} = req.params;
        const user = await usermodel.findByIdAndUpdate(id,{isDeleted : true , deletedAt : new Date()});
        return res.status(200).json({message:"student deleted successfully",data:user})
    }catch(error){
        return res.status(500).json({message:error.message});
    }
}

const deleteteacher = async (req,res)=>{
    try{
        const {id} = req.params;
        const user = await usermodel.findByIdAndDelete(id);
        return res.status(200).json({message:"teacher deleted successfully",data:user})
    }catch(error){
        return res.status(500).json({message:error.message});
    }
}
const updateTeacher = async (req,res) =>{
    try{
        const user = await usermodel.findById(req.params.id).select("-password")
        if(!user){
            return console.log("user not found")
        }

        console.log("user to update", user)

        const {username , firstname , lastname ,email ,role , subject} = req.body

        if(!username || !firstname || !lastname || !email || !role){
            return res.json({"massage" : "All fields are required"})
        }

        await usermodel.findByIdAndUpdate(req.params.id , {username , firstname , lastname , email , role , subject})
        console.log("teacher update successfull")
        return res.status(200).json({"massage" : "teacher update successfull"})
    }catch(err){
       return res.json({"err" : "internal server error"})
    }
}

const addStandard = async(req,res)=>{
    try{
        const {standard} = req.body 
        await standardModel.create({"standard" : standard})
       return res.status(200).json({"massage" :"standard add success"})
    }catch(err){
        console.log(err)
        return res.json({"massage" :"internal server error"})
    }

}

const addSubject =async (req,res)=>{
    try{
        const {name , standardId} = req.body 
        await subjectModel.create({name , standardId})
       return res.status(200).json({"massage" :"subject add success"})
    }catch(err){
        console.log(err)
        return res.json({"massage" :"internal server error"})
    }
}

const viewSubjects =async (req,res)=>{
    const subjects = await subjectModel.find() 
    res.json({"subjectData" : subjects})
}

const viewStandard =async (req,res)=>{
    const standard = await standardModel.find() 
    res.json({"subjectData" : standard})
}

const viewStudent =async(req,res)=>{
    const userId = req.user.id

    const user = await usermodel.findById(userId)
    const studentToShow = []

    if(user.role === "teacher"){
        const subjects = user.subject

        for(let i = 0 ; i < subjects.length ; i++){

            const standard = await subjectModel.findOne({name : subjects[i]}).populate({
                path :"standardId",
                select : "standard"
            })

            const student = await usermodel.find({role :"student" ,standard})
            studentToShow.push(student)
        }
        res.json({'students':studentToShow})
    }else if(user.role === "Admin"){
        return res.json("this is Admin")
    }

}

const markAttendence =async(req,res)=>{
    const {date , studentId,status} = req.body
    
    await attendenceModel.create({classId: req.body.classId,
                        date,
                        records: [
                            {
                                studentId,
                                status
                            }
                        ],
                        markedBy: req.user.id})
    res.json({"massage" : "attendence marked for student "})
}

module.exports = { register, login, admincontroller, teachercontroller, studentcontroller, AdminDashboard, TeacherDashboard, StudentDashboard,createteacher,createstudent,viewAllStudent,viewteacher,deletestudent,deleteteacher, updateTeacher , addStandard , addSubject ,viewSubjects , viewStandard ,viewStudent , markAttendence}
