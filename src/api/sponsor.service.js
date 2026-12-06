import API_URL from "./config.js";

export const sponsorService = {
  async getSponsors(token) {
    const response = await fetch(`${API_URL}/sponsors`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: token || ""
      }
    });
    return handleResponses(response);
  },

  async addSponsor(token, payload) {
    const response = await fetch(`${API_URL}/sponsors`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token || ""
      },
      body: JSON.stringify(payload)
    });
    return handleResponses(response);
  },

  async editSponsor(token, payload) {
    const response = await fetch(`${API_URL}/sponsors/${payload._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token || ""
      },
      body: JSON.stringify(payload)
    });
    return handleResponses(response);
  },

  async removeSponsor(token, id) {
    const response = await fetch(`${API_URL}/sponsors/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: token || ""
      }
    });
    return handleResponses(response);
  }
};

async function handleResponses(response) {
  if (response.ok) {
    return await response.json();
  }
  const errorData = await response.json().catch(() => ({}));
  throw new Error(errorData.message || `Erro HTTP ${response.status}`);
}

export default sponsorService;
