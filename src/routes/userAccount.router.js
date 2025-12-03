import {Router} from "express";
import userAccountController from "../controllers/userAccount.controller.js";

const router = Router();

router.post("/register", (req, res) => userAccountController.register(req, res));

router.get("/user/:user", (req, res) => userAccountController.getUser(req, res));

router.delete("/user/:user", (req, res) => userAccountController.removeUser(req, res));

router.patch("/user/:user", (req, res) => userAccountController.updateUser(req, res));

router.patch("/user/:user/role/:role", (req, res) => userAccountController.addRole(req, res));

router.delete("/user/:user/role/:role", (req, res) => userAccountController.deleteRole(req, res));

export default router;
