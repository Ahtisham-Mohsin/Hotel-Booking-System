import express from 'express';
import { posthotel, gethotels, gethotelbyid, updatehotel, deletehotel } from '../controllers/hotel.js';
import { verifyToken, authorizeRoles } from '../middleware/authmiddlewware.js';

const router = express.Router();

// Admin only for create/update/delete
router.post('/', verifyToken, authorizeRoles('admin'), posthotel);
router.put('/:id', verifyToken, authorizeRoles('admin'), updatehotel);
router.delete('/:id', verifyToken, authorizeRoles('admin'), deletehotel);

// Everyone can view hotels
router.get('/', verifyToken, gethotels);
router.get('/:id', verifyToken, gethotelbyid);

export default router;