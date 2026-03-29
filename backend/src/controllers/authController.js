/**
 * Auth Controller
 * Handles user authentication (signup, login)
 */

const db = require('../config/database');

const authController = {
    /**
     * User Signup
     * POST /api/auth/signup
     */
    async signup(req, res) {
        try {
            const { username, email, password } = req.body;

            // Validation
            if (!username || !email || !password) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'All fields are required' 
                });
            }

            // Check if user exists
            const existingUser = await db.query(
                'SELECT id FROM users WHERE email = $1',
                [email]
            );

            if (existingUser.rows.length > 0) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'Email already registered' 
                });
            }

            // Create user
            const result = await db.query(
                'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
                [username, email, password]
            );

            res.status(201).json({
                success: true,
                message: 'Account created successfully',
                user: result.rows[0]
            });
        } catch (error) {
            console.error('Signup error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Server error during signup' 
            });
        }
    },

    /**
     * User Login
     * POST /api/auth/login
     */
    async login(req, res) {
        try {
            const { email, password } = req.body;

            // Validation
            if (!email || !password) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'Email and password are required' 
                });
            }

            // Find user
            const result = await db.query(
                'SELECT id, username, email FROM users WHERE email = $1 AND password = $2',
                [email, password]
            );

            if (result.rows.length === 0) {
                return res.status(401).json({ 
                    success: false, 
                    error: 'Invalid email or password' 
                });
            }

            res.json({
                success: true,
                message: 'Login successful',
                user: result.rows[0]
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Server error during login' 
            });
        }
    }
};

module.exports = authController;
