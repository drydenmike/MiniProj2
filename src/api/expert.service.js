import API_URL from "./config.js";

export const expertService = {
  async getExperts(token) {
    const response = await fetch(`${API_URL}/experts`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: token || ""
      }
    });
    return handleResponses(response);
  },

  async addExpert(token, payload) {
    const response = await fetch(`${API_URL}/experts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token || ""
      },
      body: JSON.stringify(payload)
    });
    return handleResponses(response);
  },

  async editExpert(token, payload) {
    const response = await fetch(`${API_URL}/experts/${payload._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token || ""
      },
      body: JSON.stringify(payload)
    });
    return handleResponses(response);
  },

  async removeExpert(token, id) {
    const response = await fetch(`${API_URL}/experts/${id}`, {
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

export default expertService;
