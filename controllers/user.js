const User = require("../models/user")
const bcrypt = require('bcrypt');
const { setUser, getUser } = require('../service/auth')
const saltRounds = 10;

const handleUserSignup = async (req, res) => {
    const { name, email, password, } = req.body
    if ( !name || !email || !password ) {
        return res.json({ message: 'All fields are required' })
    }

    const existingUser = await User.findOne({ email });
    if(existingUser) {
        return res.status(400).json({ message: 'Email already exists' })
    }

    const hashed = await bcrypt.hash(password, saltRounds);

    await User.create({
        name: name,
        email: email,
        password: hashed
    });

    return res.status(201).json({ message: "User created successfully" });
}

const handleUserLogin = async (req, res) => {
    const { email, password } = req.body

    const user = await User.findOne({
        email: email,
    })

    if(!user){
        return res.json({ message: 'Invalid email or password' })
    }

    const matchedPassword = await bcrypt.compare(password, user.password);

    if(!matchedPassword) return res.json({ message: 'Invalid password' })


    const token = setUser(user)
    res.cookie("token", token)
    return res.status(201).json({ message: 'Login successfull', token: token, 
        user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
     })
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}