import userModal from '../model/auth.modal.js'
import jsonWebToken from 'jsonwebtoken'
import bcrypt from 'bcrypt'

export const Login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).send({ message: "email & password is required" });
    }
    const user = await userModal.findOne({ email });
    if (!user) {
        return res.status(400).send({ message: "email is not exist please register" });
    }
    const hashPassword = await bcrypt.compare(password, user.password);
    const token = jsonWebToken.sign({ email, user: user.type, id: user?._id }, process.env.JWT_SECRET, { expiresIn: "1h" })
    res.status(201).send({ message: "this is login route" ,token})
}

export const Register = async (req, res) => {

    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).send({ message: "name email password are mandatory" })
        }
        const User = await userModal.findOne({ email });
        if (User) {
            return res.status(400).send({ message: "email already exists" })
        }
        const hashPassword = await bcrypt.hash(password, 10);

        await userModal.create({
            name,
            email,
            password: hashPassword,
            role:"user"
        })

        return res.status(201).json({ message: "this is register route" })

    } catch (err) {
        console.log("the error is", err);
        return res.status(500).json(err)
    }
}