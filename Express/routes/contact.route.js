import express from 'express'
import { postContact, getContacts, getContactById, deleteContact} from '../controllers/contact.js'

let router=express.Router();

router.post('/create/contact',postContact);
router.get('/get/contact',getContacts);
router.delete('/delete/contact/:id', deleteContact);
router.get('/get/contact/:id',getContactById);


export default router;