import {Router} from "express";
import userAccountController from "../controllers/userAccount.controller.js";
import validate from "../middlewares/validation.middleware.js";

const router = Router();

router.post('/register', validate('register', 'body'), userAccountController.register);
router.post('/login', userAccountController.login);
router.delete('/user/:user', userAccountController.deleteUser);
router.patch('/user/:user', validate('updateUser', 'body'), userAccountController.updateUser);
router.patch('/user/:user/role/:role', validate('roleParams', 'params'), userAccountController.addRole);
router.delete('/user/:user/role/:role', validate('roleParams', 'params'), userAccountController.deleteRole);
router.patch('/password', validate('changePassword', 'body'), userAccountController.changePassword);
router.get('/user/:user', userAccountController.getUser);

export default router;