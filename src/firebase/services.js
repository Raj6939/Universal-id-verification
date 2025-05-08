import { db, storage } from './config';
import { collection, addDoc, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import config from '../config';

export const saveUserData = async (userData) => {
  try {
    // Save only essential user data to Firestore
    const userDoc = await addDoc(collection(db, 'users'), {
      lastName: userData.lastName,
      phoneNumber: userData.phoneNumber,
      pin: userData.pin,
      did: userData.did,
      vcID: userData.vcID,
      createdAt: new Date().toISOString()
    });

    return userDoc.id;
  } catch (error) {
    console.error('Error saving user data:', error);
    throw error;
  }
};

export const verifyUserPin = async (pin) => {
  try {
    const q = query(collection(db, 'users'), where('pin', '==', pin));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return null;
    }

    const userData = querySnapshot.docs[0].data();
    
    // Fetch credential data from API
    const url = `${config.subdomain}/api/v1/credential/${userData.vcID}?retrieveCredential=true`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.authToken}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Error: ${errorData.message || response.statusText}`);
    }

    const credentialData = await response.json();
    
    // Format the data for selective disclosure
    console.log("Hi i am credentialData");
    console.log(credentialData);
    const formattedData = {
      name: credentialData.credentialDocument.credentialSubject.lastName,
      nationalID: "2823921212",
      birthDate: "1990-01-01",
      phoneNumber: credentialData.credentialDocument.credentialSubject.phoneNumber,
      address: "123 Street, City LA"
    };

    return {
      userData,
      credentialData: formattedData
    };
  } catch (error) {
    console.error('Error verifying PIN:', error);
    throw error;
  }
};

export const getUserById = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (!userDoc.exists()) {
      return null;
    }
    return userDoc.data();
  } catch (error) {
    console.error('Error getting user:', error);
    throw error;
  }
};

export const shareSelectedData = async (selectedData, clientId, ws) => {
  try {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: "shareData",
        payload: selectedData,
        clientId: clientId
      }));
      return true;
    } else {
      throw new Error("WebSocket is not connected");
    }
  } catch (error) {
    console.error('Error sharing data:', error);
    throw error;
  }
}; 