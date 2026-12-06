import jwt from "jsonwebtoken"
const isAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({ message: "Please login first." })
        }
        const secretKey = process.env.JWT_SECRET
        const decoded = jwt.verify(token, secretKey)
        req.userId = decoded.userId
        next()
    } catch (error) {
        return res.status(401).json({ message: `Token verification error ${error}` })
    }
}
export default isAuth
