import express from 'express';
import { postroom, getrooms, getroombyid, updateroom, deleteroom } from '../controllers/room.js';
import { verifyToken, authorizeRoles } from '../middleware/authmiddlewware.js';

const router = express.Router();

// Admin & receptionist can create/update/delete rooms
router.post('/', verifyToken, authorizeRoles('admin', 'receptionist'), postroom);
router.put('/:id', verifyToken, authorizeRoles('admin', 'receptionist'), updateroom);
router.delete('/:id', verifyToken, authorizeRoles('admin', 'receptionist'), deleteroom);

// Everyone can view rooms
router.get('/', verifyToken, getrooms);
router.get('/:id', verifyToken, getroombyid);

export default router;