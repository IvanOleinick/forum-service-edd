import userAccountService from "../services/userAccount.service.js";

class UserAccountController {

    async register(req, res) {
        try {
            const userData = req.body;
            const createdUser = await userAccountService.register(userData);

            if (!createdUser) {
                return res.sendStatus(409);
            }

            const { password, ...userWithoutPassword } = createdUser;
            return res.status(200).json(userWithoutPassword);
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    }

    async getUser(req, res) {
        try {
            const login = req.params.user;
            const user = await userAccountService.getUser(login);

            if (!user) {
                return res.sendStatus(404);
            }

            const { password, ...userWithoutPassword } = user;
            return res.status(200).json(userWithoutPassword);
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    }

    async removeUser(req, res) {
        try {
            const login = req.params.user;
            const deletedUser = await userAccountService.removeUser(login);

            if (!deletedUser) {
                return res.sendStatus(404);
            }

            const { password, ...userWithoutPassword } = deletedUser;
            return res.status(200).json(userWithoutPassword);
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    }

    async updateUser(req, res) {
        try {
            const login = req.params.user;
            const updateData = req.body;
            const updatedUser = await userAccountService.updateUser(login, updateData);

            if (!updatedUser) {
                return res.sendStatus(404);
            }

            const { password, ...userWithoutPassword } = updatedUser;
            return res.status(200).json(userWithoutPassword);
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    }

    async addRole(req, res) {
        try {
            const login = req.params.user;
            const role = req.params.role;
            const updatedUser = await userAccountService.changeRole(login, role, true);

            if (!updatedUser) {
                return res.sendStatus(404);
            }

            const { password, ...userWithoutPassword } = updatedUser;
            return res.status(200).json(userWithoutPassword);
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    }

    async deleteRole(req, res) {
        try {
            const login = req.params.user;
            const role = req.params.role;
            const updatedUser = await userAccountService.deleteRole(login, role);

            if (!updatedUser) {
                return res.sendStatus(404);
            }

            const { password, ...userWithoutPassword } = updatedUser;
            return res.status(200).json(userWithoutPassword);
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    }
}

export default new UserAccountController();
