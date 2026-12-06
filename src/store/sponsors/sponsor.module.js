import sponsorService from "@/api/sponsor.service";
import {
  FETCH_SPONSORS,
  ADD_SPONSOR,
  EDIT_SPONSOR,
  REMOVE_SPONSOR,
  SET_SPONSORS,
  SET_MESSAGE
} from "./sponsor.constants";

const INITIAL_DATA = [
  {
    _id: "sp01",
    id: "sp01",
    name: "Oceanário de Lisboa",
    category: "Ouro",
    animal: "Lontra-marinha",
    donationDate: "2026-01-15"
  },
  {
    _id: "sp02",
    id: "sp02",
    name: "Fundação Gulbenkian",
    category: "Prata",
    animal: "Lince-ibérico",
    donationDate: "2026-02-10"
  },
  {
    _id: "sp03",
    id: "sp03",
    name: "Associação Biológica Sintra",
    category: "Bronze",
    animal: "Lobo-ibérico",
    donationDate: "2026-03-01"
  }
];

function getStoredSponsors() {
  try {
    const raw = localStorage.getItem("animalec_sponsors");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    return [...INITIAL_DATA];
  }
  return [...INITIAL_DATA];
}

function persist(list) {
  try {
    localStorage.setItem("animalec_sponsors", JSON.stringify(list));
  } catch (error) {
    return false;
  }
  return true;
}

const state = {
  sponsors: getStoredSponsors(),
  message: ""
};

const getters = {
  getSponsors: state => state.sponsors,
  getSponsorById: state => id => state.sponsors.find(s => s._id === id),
  getMessage: state => state.message
};

const actions = {
  [FETCH_SPONSORS]: ({ commit, rootState }) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      sponsorService
        .getSponsors(token)
        .then(res => {
          if (res && res.body && Array.isArray(res.body) && res.body.length > 0) {
            commit(SET_SPONSORS, res.body);
            persist(res.body);
            resolve(res.body);
          } else {
            resolve(state.sponsors);
          }
        })
        .catch(() => {
          resolve(state.sponsors);
        });
    });
  },
  [ADD_SPONSOR]: ({ commit, rootState }, payload) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      payload._id = payload._id || "sp_" + Date.now();
      const updated = [...state.sponsors, payload];
      commit(SET_SPONSORS, updated);
      persist(updated);
      commit(SET_MESSAGE, "Patrocinador adicionado com sucesso!", { root: true });
      sponsorService.addSponsor(token, payload).catch(() => {
        return false;
      });
      resolve(payload);
    });
  },
  [EDIT_SPONSOR]: ({ commit, rootState }, payload) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      const index = state.sponsors.findIndex(s => s._id === payload._id);
      const updated = [...state.sponsors];
      if (index !== -1) {
        updated.splice(index, 1, payload);
      }
      commit(SET_SPONSORS, updated);
      persist(updated);
      commit(SET_MESSAGE, "Patrocinador atualizado com sucesso!", { root: true });
      sponsorService.editSponsor(token, payload).catch(() => {
        return false;
      });
      resolve(payload);
    });
  },
  [REMOVE_SPONSOR]: ({ commit, rootState }, id) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      const updated = state.sponsors.filter(s => s._id !== id);
      commit(SET_SPONSORS, updated);
      persist(updated);
      commit(SET_MESSAGE, "Patrocinador removido com sucesso!", { root: true });
      sponsorService.removeSponsor(token, id).catch(() => {
        return false;
      });
      resolve(id);
    });
  }
};

const mutations = {
  [SET_SPONSORS]: (state, list) => {
    state.sponsors = list;
  },
  [SET_MESSAGE]: (state, msg) => {
    state.message = msg;
  }
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
};
