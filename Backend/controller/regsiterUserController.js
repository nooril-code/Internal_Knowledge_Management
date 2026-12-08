const registerUserController = ( req,res) => {
    const{username, email} = req.body;
    console.log("Registering user:", username, email);
    res.status(201).json({message: "User register "})
}
module.exports = registerUserController;