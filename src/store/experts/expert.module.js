import expertService from "@/api/expert.service";
import {
  FETCH_EXPERTS,
  ADD_EXPERT,
  EDIT_EXPERT,
  REMOVE_EXPERT,
  SET_EXPERTS,
  SET_MESSAGE
} from "./expert.constants";

const INITIAL_DATA = [
  {
    _id: "exp01",
    id: "exp01",
    name: "Dra. Maria Joao Valente",
    institution: "Universidade do Algarve / ICNF",
    role: "Bióloga e Investigadora",
    specialty: "Mamíferos Ibéricos",
    curatedSpecies: "Lince-ibérico, Lobo-ibérico",
    registrationDate: "2026-01-10"
  },
  {
    _id: "exp02",
    id: "exp02",
    name: "Prof. Dr. Carlos Almaça",
    institution: "Museu Nacional de História Natural",
    role: "Curador Científico",
    specialty: "Ornitologia",
    curatedSpecies: "Águia-imperial-ibérica",
    registrationDate: "2026-01-20"
  }
];

function getStoredExperts() {
  try {
    const raw = localStorage.getItem("animalec_experts");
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
    localStorage.setItem("animalec_experts", JSON.stringify(list));
  } catch (error) {
    return false;
  }
  return true;
}

const state = {
  experts: getStoredExperts(),
  message: ""
};

const getters = {
  getExperts: state => state.experts,
  getExpertById: state => id => state.experts.find(e => e._id === id),
  getMessage: state => state.message
};

const actions = {
  [FETCH_EXPERTS]: ({ commit, rootState }) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      expertService
        .getExperts(token)
        .then(res => {
          if (res && res.body && Array.isArray(res.body) && res.body.length > 0) {
            commit(SET_EXPERTS, res.body);
            persist(res.body);
            resolve(res.body);
          } else {
            resolve(state.experts);
          }
        })
        .catch(() => {
          resolve(state.experts);
        });
    });
  },
  [ADD_EXPERT]: ({ commit, rootState }, payload) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      payload._id = payload._id || "exp_" + Date.now();
      const updated = [...state.experts, payload];
      commit(SET_EXPERTS, updated);
      persist(updated);
      commit(SET_MESSAGE, "Especialista adicionado com sucesso!", { root: true });
      expertService.addExpert(token, payload).catch(() => {
        return false;
      });
      resolve(payload);
    });
  },
  [EDIT_EXPERT]: ({ commit, rootState }, payload) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      const index = state.experts.findIndex(e => e._id === payload._id);
      const updated = [...state.experts];
      if (index !== -1) {
        updated.splice(index, 1, payload);
      }
      commit(SET_EXPERTS, updated);
      persist(updated);
      commit(SET_MESSAGE, "Especialista atualizado com sucesso!", { root: true });
      expertService.editExpert(token, payload).catch(() => {
        return false;
      });
      resolve(payload);
    });
  },
  [REMOVE_EXPERT]: ({ commit, rootState }, id) => {
    return new Promise(resolve => {
      const token = rootState.auth ? rootState.auth.token : "";
      const updated = state.experts.filter(e => e._id !== id);
      commit(SET_EXPERTS, updated);
      persist(updated);
      commit(SET_MESSAGE, "Especialista removido com sucesso!", { root: true });
      expertService.removeExpert(token, id).catch(() => {
        return false;
      });
      resolve(id);
    });
  }
};

const mutations = {
  [SET_EXPERTS]: (state, list) => {
    state.experts = list;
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
