const axios = require("axios");
const { expect } = require("chai");

describe('suiteName: getPetById', () => {
    it('testCaseName: should get pet by ID', async () => {
        const endpoint = 'https://petstore.swagger.io/v2/pet/10';
        try {
        const response = await axios.get(endpoint);
        //console.log(response.data);
        
        expect(response.status).to.equal(200);
        expect(response.data.id).to.equal(10);
        expect(response.data.name).to.equal('doggie');
        } catch (error) {
        console.error('Error fetching pet by ID:', error);
        throw error;
        }
    });
});

