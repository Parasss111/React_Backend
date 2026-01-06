const User = require("../Model/User.model")
const bcrypt = require("bcrypt")

const Default = (req, res) => {
    res.json({
        success: true,
        message: "Hii User"
    })
}

const login = async (req, res) => {
    const {username, password} = req.body;
try{
    const hash = await bcrypt.hash(password,10);
    const newUser = new User({
        username,
        password:hash
    })

    const response = await newUser.save(); 
    res.json({
        success: true,
        data: response
    })
} catch(err){
    return res.json({
        success: false,
        message: err.message
    })
}
}



module.exports = { Default, login }