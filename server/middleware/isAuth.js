import jwt from 'jsonwebtoken'

export const isAuth = (req, res, next) => {
    try {
        const token = req.cookies?.token

        if(!token){
            return res.status(401).json({success: "false", message: "authentication required. please login"})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.userId = decoded.userId

        next()

    } catch (error) {
        console.log(error);
        return res.status(401).json({success: "false", message: "invalid or expired token. please login again"})
    }
}