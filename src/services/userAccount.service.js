class UserAccountService {
    async register(user) {
     //TODO: register user
    }
    async getUser(login) {
        //TODO: login user
    }
    async removeUser(login){
    //TODO: delete user
    }
    async updateUser(login,user){
        //TODO: update user
    }
    async changeRole(login,role,isAddRole){
        //TODO: add role to user
    }
    async deleteRole(login,role){
        //TODO: delete role from user
    }
    async changePassword(login,newPassword){
        //TODO: change password
    }

}

export default new UserAccountService();