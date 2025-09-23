import jwt from "jsonwebtoken";

export function generateUserToken(user) {
    return jwt.sign({user}, process.env.JWT_SECRET,{
         expiresIn: "1d"
    })
}

export const generateOwnerToken = (owner) => {
    const {role,id} = owner;
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: "1d"
    })
}

// ✅ New function for the admin
export const generateAdminToken = (admin) => {
    // The payload includes the admin's unique ID and their role
    const payload = {
        id: admin._id,
        role: 'admin' 
    };
    
    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "1d"
    });
};