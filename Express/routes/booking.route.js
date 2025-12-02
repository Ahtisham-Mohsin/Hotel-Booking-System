import express from 'express';
import { postbooking, getbookings, getbookingbyid, updatebooking, deletebooking } from '../controllers/booking.js';
import { verifyToken, authorizeRoles } from '../middleware/authmiddlewware.js';

const router = express.Router();

router.post('/', verifyToken, authorizeRoles('user'), postbooking);
router.get('/get', verifyToken, getbookings);
router.get('/user/:id', verifyToken, getbookingbyid);
router.put('/:id', verifyToken, updatebooking);
router.delete('/:id', verifyToken, authorizeRoles('admin'), deletebooking);

export default router;