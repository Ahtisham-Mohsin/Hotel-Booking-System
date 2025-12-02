import express from 'express';
import { postcity, getcities, getcitybyid, updatecity, deletecity } from '../controllers/city.js';
import { verifyToken, authorizeRoles } from '../middleware/authmiddlewware.js';

const router = express.Router();

// Admin only for create/update/delete
router.post('/', verifyToken, authorizeRoles('admin'), postcity);
router.put('/:id', verifyToken, authorizeRoles('admin'), updatecity);
router.delete('/:id', verifyToken, authorizeRoles('admin'), deletecity);

// Everyone can view cities
router.get('/', verifyToken, getcities);
router.get('/:id', verifyToken, getcitybyid);

export default router;