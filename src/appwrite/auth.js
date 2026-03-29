import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );

      // Auto-login after account creation
      return this.login({ email, password });
    } catch (error) {
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      return null; // suppress guest error
    }
  }

  async logout() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      console.log("Logout error:", error);
    }
  }

  //---------------- PASSWORD RESET ----------------
  //   async forgetPassword(email) {
  //     try {
  //       return await this.account.createRecovery(email, conf.passwordResetUrl);
  //     } catch (error) {
  //       throw error;
  //     }
  // }

  //   async resetPassword(userId, secret, newPassword) {
  //     try {
  //       return await this.account.updateRecovery(userId, secret, newPassword);
  //     } catch (error) {
  //       throw error;
  //     }
  // }
  //   async getSession(sessionId) {
  //     try {
  //       return await this.account.getSession(sessionId);
  //     } catch (error) {
  //       throw error;
  //     }

  //     async updateName(newName) {
  //       try {
  //         const user = await this.account.updateName(newName);
  //         return user;
  //       } catch (error) {
  //         throw error;
  //       }
  //     }
  // }
}
const authService = new AuthService();
export default authService;
