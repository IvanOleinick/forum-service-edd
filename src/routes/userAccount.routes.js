import {Router} from "express";
import userAccountController from "../controllers/userAccount.controller.js";
import validate from "../middlewares/validation.middleware.js";
import ownerOrAdmin, {adminOnly, authenticatedOnly, owner} from "../middlewares/permission.Middleware.js";

const router = Router();

router.post('/register', validate('register'), userAccountController.register);
router.post('/login', userAccountController.login);
router.delete('/user/:user',ownerOrAdmin, userAccountController.deleteUser);
router.patch('/user/:user', validate('updateUser'),owner, userAccountController.updateUser);
router.patch('/user/:user/role/:role', validate('changeRoles', 'params'),adminOnly, userAccountController.addRole);
router.delete('/user/:user/role/:role', validate('changeRoles', 'params'),adminOnly, userAccountController.deleteRole);
router.patch('/password',authenticatedOnly, userAccountController.changePassword);
router.get('/user/:user',authenticatedOnly, userAccountController.getUser);

export default router;