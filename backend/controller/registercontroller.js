import registerModel from "../model/registermodel.js"

const registerController = async (req, res) => {
    try {
        const reqBody = req.body

        if (!reqBody.email || !reqBody.password || !reqBody.userName || !reqBody.role) {
            res.status(400).json({
                message: "Please fill in all required fields"
            })
        }
        
        const result = await registerModel(reqBody.email, reqBody.password, reqBody.userName, reqBody.role)

        if (result.rowsAffected[0] === 0) {
            res.status(422).json({
                message: "User not created"
            })
        }

        else {
            res.status(201).json({
                message: "Account has been created"
            })
        }

    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Server error"
        })
    }

}

export default registerController