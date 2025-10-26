// Firebase Firestore Module
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase-config.js';

class FirestoreManager {
  constructor() {
    this.collections = {
      clients: 'clients',
      projects: 'projects',
      tasks: 'tasks',
      team: 'team',
      users: 'users'
    };
  }

  // Generic CRUD operations
  async create(collectionName, data) {
    try {
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      console.log(`✅ Document created in ${collectionName}:`, docRef.id);
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error(`❌ Error creating document in ${collectionName}:`, error);
      return { success: false, error: error.message };
    }
  }

  async read(collectionName, docId = null) {
    try {
      if (docId) {
        // Read single document
        const docRef = doc(db, collectionName, docId);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
        } else {
          return { success: false, error: 'Document not found' };
        }
      } else {
        // Read all documents
        const querySnapshot = await getDocs(collection(db, collectionName));
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        return { success: true, data };
      }
    } catch (error) {
      console.error(`❌ Error reading from ${collectionName}:`, error);
      return { success: false, error: error.message };
    }
  }

  async update(collectionName, docId, data) {
    try {
      const docRef = doc(db, collectionName, docId);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      console.log(`✅ Document updated in ${collectionName}:`, docId);
      return { success: true };
    } catch (error) {
      console.error(`❌ Error updating document in ${collectionName}:`, error);
      return { success: false, error: error.message };
    }
  }

  async delete(collectionName, docId) {
    try {
      await deleteDoc(doc(db, collectionName, docId));
      console.log(`✅ Document deleted from ${collectionName}:`, docId);
      return { success: true };
    } catch (error) {
      console.error(`❌ Error deleting document from ${collectionName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Query with filters
  async query(collectionName, filters = [], orderByField = null, limitCount = null) {
    try {
      let q = collection(db, collectionName);
      
      // Apply filters
      filters.forEach(filter => {
        q = query(q, where(filter.field, filter.operator, filter.value));
      });
      
      // Apply ordering
      if (orderByField) {
        q = query(q, orderBy(orderByField));
      }
      
      // Apply limit
      if (limitCount) {
        q = query(q, limit(limitCount));
      }
      
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      
      return { success: true, data };
    } catch (error) {
      console.error(`❌ Error querying ${collectionName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Real-time listeners
  subscribeToCollection(collectionName, callback, filters = []) {
    let q = collection(db, collectionName);
    
    // Apply filters
    filters.forEach(filter => {
      q = query(q, where(filter.field, filter.operator, filter.value));
    });
    
    return onSnapshot(q, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      callback(data);
    });
  }

  // Clients specific methods
  async createClient(clientData) {
    return await this.create(this.collections.clients, clientData);
  }

  async getClients(filters = []) {
    return await this.query(this.collections.clients, filters, 'name');
  }

  async getClient(clientId) {
    return await this.read(this.collections.clients, clientId);
  }

  async updateClient(clientId, clientData) {
    return await this.update(this.collections.clients, clientId, clientData);
  }

  async deleteClient(clientId) {
    return await this.delete(this.collections.clients, clientId);
  }

  // Projects specific methods
  async createProject(projectData) {
    return await this.create(this.collections.projects, projectData);
  }

  async getProjects(filters = []) {
    return await this.query(this.collections.projects, filters, 'createdAt');
  }

  async getProject(projectId) {
    return await this.read(this.collections.projects, projectId);
  }

  async updateProject(projectId, projectData) {
    return await this.update(this.collections.projects, projectId, projectData);
  }

  async deleteProject(projectId) {
    return await this.delete(this.collections.projects, projectId);
  }

  // Tasks specific methods
  async createTask(taskData) {
    return await this.create(this.collections.tasks, taskData);
  }

  async getTasks(filters = []) {
    return await this.query(this.collections.tasks, filters, 'createdAt');
  }

  async getTask(taskId) {
    return await this.read(this.collections.tasks, taskId);
  }

  async updateTask(taskId, taskData) {
    return await this.update(this.collections.tasks, taskId, taskData);
  }

  async deleteTask(taskId) {
    return await this.delete(this.collections.tasks, taskId);
  }

  // Team specific methods
  async createTeamMember(memberData) {
    return await this.create(this.collections.team, memberData);
  }

  async getTeamMembers() {
    return await this.query(this.collections.team, [], 'name');
  }

  async updateTeamMember(memberId, memberData) {
    return await this.update(this.collections.team, memberId, memberData);
  }

  async deleteTeamMember(memberId) {
    return await this.delete(this.collections.team, memberId);
  }
}

// Create global instance
window.FirestoreManager = new FirestoreManager();

// Export for module usage
export default window.FirestoreManager;
