// Firebase Storage Module
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject, 
  listAll,
  getMetadata,
  updateMetadata 
} from 'firebase/storage';
import { storage } from './firebase-config.js';

class StorageManager {
  constructor() {
    this.storageRef = storage;
    this.folders = {
      clients: 'clients',
      projects: 'projects',
      documents: 'documents',
      avatars: 'avatars',
      attachments: 'attachments'
    };
  }

  // Upload file
  async uploadFile(folder, fileName, file, metadata = {}) {
    try {
      const fileRef = ref(this.storageRef, `${folder}/${fileName}`);
      
      // Upload file
      const snapshot = await uploadBytes(fileRef, file, {
        customMetadata: {
          uploadedAt: new Date().toISOString(),
          uploadedBy: window.AuthManager?.getCurrentUser()?.uid || 'anonymous',
          ...metadata
        }
      });
      
      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      console.log('✅ File uploaded successfully:', downloadURL);
      return { 
        success: true, 
        downloadURL, 
        fileName: snapshot.ref.name,
        size: snapshot.metadata.size,
        contentType: snapshot.metadata.contentType
      };
    } catch (error) {
      console.error('❌ Error uploading file:', error);
      return { success: false, error: error.message };
    }
  }

  // Upload client document
  async uploadClientDocument(clientId, file) {
    const fileName = `${clientId}_${Date.now()}_${file.name}`;
    return await this.uploadFile(this.folders.clients, fileName, file, {
      clientId: clientId,
      type: 'client-document'
    });
  }

  // Upload project attachment
  async uploadProjectAttachment(projectId, file) {
    const fileName = `${projectId}_${Date.now()}_${file.name}`;
    return await this.uploadFile(this.folders.projects, fileName, file, {
      projectId: projectId,
      type: 'project-attachment'
    });
  }

  // Upload user avatar
  async uploadAvatar(userId, file) {
    const fileName = `avatar_${userId}_${Date.now()}.${file.name.split('.').pop()}`;
    return await this.uploadFile(this.folders.avatars, fileName, file, {
      userId: userId,
      type: 'avatar'
    });
  }

  // Upload general document
  async uploadDocument(file, category = 'general') {
    const fileName = `${category}_${Date.now()}_${file.name}`;
    return await this.uploadFile(this.folders.documents, fileName, file, {
      category: category,
      type: 'document'
    });
  }

  // Get file download URL
  async getDownloadURL(folder, fileName) {
    try {
      const fileRef = ref(this.storageRef, `${folder}/${fileName}`);
      const downloadURL = await getDownloadURL(fileRef);
      return { success: true, downloadURL };
    } catch (error) {
      console.error('❌ Error getting download URL:', error);
      return { success: false, error: error.message };
    }
  }

  // Delete file
  async deleteFile(folder, fileName) {
    try {
      const fileRef = ref(this.storageRef, `${folder}/${fileName}`);
      await deleteObject(fileRef);
      console.log('✅ File deleted successfully:', fileName);
      return { success: true };
    } catch (error) {
      console.error('❌ Error deleting file:', error);
      return { success: false, error: error.message };
    }
  }

  // List files in folder
  async listFiles(folder) {
    try {
      const folderRef = ref(this.storageRef, folder);
      const result = await listAll(folderRef);
      
      const files = [];
      for (const itemRef of result.items) {
        const metadata = await getMetadata(itemRef);
        const downloadURL = await getDownloadURL(itemRef);
        
        files.push({
          name: itemRef.name,
          downloadURL,
          size: metadata.size,
          contentType: metadata.contentType,
          createdAt: metadata.timeCreated,
          updatedAt: metadata.updated,
          customMetadata: metadata.customMetadata
        });
      }
      
      return { success: true, files };
    } catch (error) {
      console.error('❌ Error listing files:', error);
      return { success: false, error: error.message };
    }
  }

  // Get file metadata
  async getFileMetadata(folder, fileName) {
    try {
      const fileRef = ref(this.storageRef, `${folder}/${fileName}`);
      const metadata = await getMetadata(fileRef);
      return { success: true, metadata };
    } catch (error) {
      console.error('❌ Error getting file metadata:', error);
      return { success: false, error: error.message };
    }
  }

  // Update file metadata
  async updateFileMetadata(folder, fileName, newMetadata) {
    try {
      const fileRef = ref(this.storageRef, `${folder}/${fileName}`);
      await updateMetadata(fileRef, {
        customMetadata: newMetadata
      });
      console.log('✅ File metadata updated:', fileName);
      return { success: true };
    } catch (error) {
      console.error('❌ Error updating file metadata:', error);
      return { success: false, error: error.message };
    }
  }

  // Helper method to format file size
  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  // Helper method to validate file type
  validateFileType(file, allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf']) {
    return allowedTypes.includes(file.type);
  }

  // Helper method to validate file size
  validateFileSize(file, maxSizeInMB = 10) {
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
    return file.size <= maxSizeInBytes;
  }
}

// Create global instance
window.StorageManager = new StorageManager();

// Export for module usage
export default window.StorageManager;
