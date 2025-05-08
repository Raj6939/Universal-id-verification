import config from '../config';

export const issueCredential = async (userData) => {
    try {
        const payload = {
            lastName: userData.lastName,
            phoneNumber: userData.phoneNumber,
            faceData: userData.faceData,
            address: userData.address,
            // nationalID: userData.nationalID,
            birthDate: userData.birthDate
        };

        const url = `${config.subdomain}/api/v1/credential/issue`;
        const body = {
            schemaId: config.schemaID,
            subjectDid: config.subDid,
            issuerDid: "did:hid:testnet:036d6edb-d4ae-4df5-9369-d5ff5598061e",
            expirationDate: "2027-12-10T18:30:00.000Z",
            fields: payload,
            namespace: "testnet",
            verificationMethodId: "did:hid:testnet:036d6edb-d4ae-4df5-9369-d5ff5598061e#key-1",
            persist: true,
            registerCredentialMethod: true,
        };
        console.log(body);

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${config.authToken}`,
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            console.log("Hi i am response for not ok");
            console.log(response);
            const errorData = await response.json();
            throw new Error(`Error: ${errorData.message || response.statusText}`);
        }

        console.log("Hi i am response");
        console.log(response);

        const data = await response.json();
        return data.credentialDocument.id;
    } catch (error) {
        console.error("Error issuing credential:", error);
        throw error;
    }
};

export const verifyCredential = async (vcID) => {
    try {
        const url = `${config.subdomain}/api/v1/credential/${vcID}?retrieveCredential=true`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${config.authToken}`,
            },
        });

        if (!response.ok) {
            console.log("Hi i am response for not ok");
            console.log(response);
            const errorData = await response.json();
            throw new Error(`Error: ${errorData.message || response.statusText}`);
        }
        console.log(response);
        console.log("Hi i am response for  ok");
        console.log(response);

        const data = await response.json();
        console.log("Hi i am data");
        console.log(data.credentialDocument.credentialSubject);
        return {
            name: data.credentialDocument.credentialSubject.lastName,
            nationalID: data.credentialDocument.credentialSubject.nationalID,
            birthDate: data.credentialDocument.credentialSubject.birthDate,
            phoneNumber: data.credentialDocument.credentialSubject.phoneNumber,
            address: data.credentialDocument.credentialSubject.address
        };
    } catch (error) {
        console.error("Error fetching credential:", error);
        throw error;
    }
}; 