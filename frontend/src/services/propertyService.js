import axios from "axios";

export const getAllProperties = async (serverUrl) => {
    try {
        const response = await axios.get(
            `${serverUrl}/api/property/getAllProperties`
        );

        return response.data.properties || [];
    } catch (error) {
        console.error("Error fetching properties:", error);
        throw error;
    }
};


export const getPropertyById = async (serverUrl, propertyId) => {
    try {
        const response = await axios.get(`${serverUrl}/api/property/getPropertyById/${propertyId}`)
return response.data.property
    }catch(error){
        console.error("Error fetching property:", error);
        throw error;
    }
}


export const getPropertiesByType =async(serverUrl,type)=>{
    try{
        const response=await axios.get(`${serverUrl}/api/property/type/${type}`)
        return response.data.properties
    }catch(error){
        console.error("Error fetching Properties:",error);
        throw error;
    }
}