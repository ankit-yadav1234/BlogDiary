import conf from "../conf/conf.js";
import { Client, ID, Databases, Storage, Query } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  // ---------------- POSTS ----------------

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        { title, content, featuredImage, status, userId }
      );
    } catch (error) {
      console.error("❌ createPost error:", error);
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        { title, content, featuredImage, status }
      );
    } catch (error) {
      console.error("❌ updatePost error:", error);
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
      return true;
    } catch (error) {
      console.error("❌ deletePost error:", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
    } catch (error) {
      console.error("❌ getPost error:", error);
      return null;
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        queries
      );
    } catch (error) {
      console.error("❌ getPosts error:", error);
      return null;
    }
  }

  // ---------------- FILES ----------------

  async uploadFile(file) {
    try {
      const uploaded = await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      );

      console.log("✅ File uploaded:", uploaded.$id);
      return uploaded;
    } catch (error) {
      console.error("❌ uploadFile error:", error);
      return null;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
      console.log("🗑️ File deleted:", fileId);
      return true;
    } catch (error) {
      console.error("❌ deleteFile error:", error);
      return false;
    }
  }

  // ✅ FINAL IMAGE FIX
  getFilePreview(fileId) {
    if (!fileId) {
      console.warn("⚠️ getFilePreview called with empty fileId");
      return "";
    }

    const url = this.bucket.getFileView(conf.appwriteBucketId, fileId);

    console.log("🖼️ IMAGE URL:", url);
    return url;
  }

  // DOWNLOAD FILE
  //   async getFileDownload(fileId) {
  //     try {
  //       return await this.bucket.getFileDownload(
  //         conf.appwriteBucketId,
  //         fileId
  //       );
  //     } catch (error) {
  //       console.error("❌ getFileDownload error:", error);
  //       return null;
  //     }
  //   }

  // // FILE INFO
  //   async getFileInfo(fileId) {
  //     try {
  //       return await this.bucket.getFile(
  //         conf.appwriteBucketId,
  //         fileId
  //       );
  //     } catch (error) {
  //       console.error("❌ getFileInfo error:", error);
  //       return null;
  //     }
  //   }
  //  async likePost(slug, userId) {
  //     try {
  //       const post = await this.getPost(slug);
  //       if (!post) {
  //         console.error("❌ likePost error: Post not found");
  //         return null;
  //       }

  //   } catch (error) {
  //       console.error("❌ likePost error:", error);
  //       return null;
  //     }
  // }
}
const service = new Service();
export default service;
