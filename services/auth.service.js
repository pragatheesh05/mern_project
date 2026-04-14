class AuthService{
    register = async((req,res)=>{
        const email = req.body.email;
        const password = req.body.password;
    })

    login = async((req,res)=>{
        const {email,password} = req.body;
    })
}