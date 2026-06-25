// Import dependencies
const jwt = require("jsonwebtoken")

const oauth = (req, res, next) => {
    // Auth
    const auth = req.headers.authorization;

    if(!auth) {
        return res.status(401).json({
            status: 401,
            errorMessage: "missing token"
        });
    }
    const token = auth.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, user) =>{
        if(err) {
            return res.status(401).json({
                status: 401,
                errorMessage: "Invalid token"
            });
        }
        req.user = user;
        next();
    });
}

// authMiddleware 
const authMiddleware = (req, res, next) => {
    try {
        // get token
        const token = req.cookies.token;
        // validate token
        if (!token) {
            // display
            return res.status(401).json({
                success : false,
                message : "Unauthorized"
            });
        }

        // check jwt 
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        // save user in request 
        req.user = decode;
        next();
    } catch (error) {
        console.error(error);

        return res.status(401).json({
            success : false,
            message : "Unauthorized"
        });
    }
}   

// check role
const checkRole = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success : false,
                message : "Forbidden"
            });
        }
        next();
    }   
};

// Export module
module.exports = {authMiddleware,checkRole,oauth};