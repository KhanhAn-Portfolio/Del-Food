const adminMiddleware = async (req, res, next) => {
    try {
        if (req.user && req.user.role === "admin") {
            next();
        } else {
            return res.status(403).json({ success: false, message: "Access denied. Admin rights required." });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error in admin middleware" });
    }
};

export default adminMiddleware;
