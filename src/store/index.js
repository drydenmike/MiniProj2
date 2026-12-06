import Vue from "vue";
import Vuex from "vuex";

import moduleBase from "./module";
import moduleAuth from "./auth/auth.module";
import moduleAnimal from "./animals/animal.module";
import moduleUser from "./users/user.module";
import moduleQuiz from "./quizzes/quiz.module";
import moduleQuestion from "./questions/question.module";

// Novos Modulos da Tarefa 3.1b / MiniProj2:
import sponsor from "./sponsors/sponsor.module";
import expert from "./experts/expert.module";

Vue.use(Vuex);

export default new Vuex.Store({
  getters: moduleBase.getters,
  mutations: moduleBase.mutations,
  state: moduleBase.state,
  actions: moduleBase.actions,
  modules: {
    auth: moduleAuth,
    animal: moduleAnimal,
    user: moduleUser,
    quiz: moduleQuiz,
    question: moduleQuestion,
    sponsor,
    expert
  }
});
