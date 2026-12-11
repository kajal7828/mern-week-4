import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'
export async function register(req, res, next) {
 try {
   const { name, email, password } = req.body
   if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || '') || !password || password.length < 8) return res.status(400).json({ message: 'Provide a name, valid email, and password of at least 8 characters' })
   if (await User.findOne({ email })) return res.status(409).json({ message: 'Email is already registered' })
   const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) })
   res.status(201).json({ token: generateToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } })
 } catch (error) { next(error) }
}
export async function login(req, res, next) {
 try {
   const { email, password } = req.body
   if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

   const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash')
   if (!user || !await bcrypt.compare(password, user.passwordHash)) {
     return res.status(401).json({ message: 'Invalid email or password' })
   }

   res.json({ token: generateToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } })
 } catch (error) { next(error) }
}
export function getMe(req, res) { res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } }) }
