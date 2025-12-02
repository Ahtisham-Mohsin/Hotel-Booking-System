import express from 'express';
import { getusers, deleteuser, postuser, getuserbyid, updateuser } from '../controllers/user.js';
import { verifyToken, authorizeRoles } from '../middleware/authmiddlewware.js';
const router = express.Router();

router.post('/create/users', verifyToken, authorizeRoles('admin'), postuser);
router.get('/get/users', verifyToken, authorizeRoles('admin'), getusers);
router.get('/get/user/:id', verifyToken, getuserbyid);
router.put('/update/user/:id', verifyToken, authorizeRoles('admin', 'user'), updateuser);
router.delete('/delete/user/:id', verifyToken, authorizeRoles('admin'), deleteuser);

export default router;