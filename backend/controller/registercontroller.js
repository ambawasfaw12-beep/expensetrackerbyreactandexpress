import registerModel from "../model/registermodel.js"
import loginModle from "../model/loginmodle.js"

const registerController = async (req, res) => {
    try {
        const { email, password, userName } = req.body

        if (!email || !password || !userName) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            })
        }
        const checkUser = await loginModle(email, password)

        if (checkUser.recordset.length == 0) {
            const result = await registerModel(email, password, userName)

            if (result.rowsAffected[0] === 0) {
                return res.status(422).json({
                    message: "User not created"
                })
            }

            else {
                return res.status(201).json({
                    message: "Account created successfully"
                })
            }
        }

        else {
            return res.status(409).json({
                message: "An account with this email already exists"
            })
        }
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Server error"
        })
    }

}

export default registerController