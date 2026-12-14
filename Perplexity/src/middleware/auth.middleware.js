import jwt from "jsonwebtoken"

export async function  identifyUser(req, res, next) {
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
          message: "Unauthorized access",
          success: false,
          err: "No token Provided"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded

        next()
    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized access",
            success: false,
            err: "Invalid token"
        })
    }


    
}