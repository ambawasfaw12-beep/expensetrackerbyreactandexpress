import jwt from "jsonwebtoken";
import "dotenv/config";

const authorizationMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Token not provided"
        });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_KEY, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                message: "Invalid or expired token"
            });
        }

        req.user = decoded;
        next();
    });
};

export default authorizationMiddleware;








// import jwt, { decode } from "jsonwebtoken"
// import 'dotenv/config'

// const authorizationmiddelWare = (req, res, next) => {

//     const authHeader = req.headers['authorization']
//     const token = authHeader && authHeader.split(' ')[1]

//     if (!token) {
//         return res.json({
//             message: "token not provide"
//         })
//     }

//     jwt.verify(token, process.env.JWT_Key, (err, decode) => {
//         if (err) {
//             return res.json({
//                 message: "Invalid or expired token"
//             })
//         }

//         req.user = decode
//         next()
//     })
// }

// export default authorizationmiddelWareko