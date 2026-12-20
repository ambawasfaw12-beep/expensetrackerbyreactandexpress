import jwt from 'jsonwebtoken'
import 'dotenv/config'

const generateToken = (id, userName, role) => {

    return jwt.sign(
               { id, userName, role }, 
               process.env.JWT_Key
            )

}

export default generateToken