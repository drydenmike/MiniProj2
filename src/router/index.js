import Vue from "vue";
import VueRouter from "vue-router";
import store from "@/store";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/Home.vue")
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/Login.vue")
  },
  {
    path: "/register",
    name: "register",
    component: () => import("@/views/Register.vue")
  },
  {
    path: "/animals",
    name: "animals",
    component: () => import("@/views/Animals.vue")
  },
  {
    path: "/animals/:animalId",
    name: "animal",
    component: () => import("@/views/Animal.vue")
  },
  {
    path: "/quizzes",
    name: "quizzes",
    component: () => import("@/views/Quizzes.vue")
  },
  {
    path: "/quizzes/:quizId",
    name: "quiz",
    component: () => import("@/views/Quiz.vue")
  },
  {
    path: "/rankings",
    name: "rankings",
    component: () => import("@/views/Ranking.vue")
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import("@/views/Profile.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/profile/edit",
    name: "editProfile",
    component: () => import("@/views/EditProfile.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin",
    name: "admin",
    component: () => import("@/views/Admin.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/users",
    name: "listUsers",
    component: () => import("@/views/users/ListUsers.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/users/add",
    name: "addUser",
    component: () => import("@/views/users/AddUser.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/users/:userId",
    name: "editUser",
    component: () => import("@/views/users/EditUser.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/animals",
    name: "listAnimals",
    component: () => import("@/views/animals/ListAnimals.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/animals/add",
    name: "addAnimal",
    component: () => import("@/views/animals/AddAnimal.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/animals/:animalId",
    name: "editAnimal",
    component: () => import("@/views/animals/EditAnimal.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/quizzes",
    name: "listQuizzes",
    component: () => import("@/views/quizzes/ListQuizzes.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/quizzes/add",
    name: "addQuiz",
    component: () => import("@/views/quizzes/AddQuiz.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/quizzes/:quizId",
    name: "editQuiz",
    component: () => import("@/views/quizzes/EditQuiz.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/questions",
    name: "listQuestions",
    component: () => import("@/views/questions/ListQuestions.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/questions/add",
    name: "addQuestion",
    component: () => import("@/views/questions/AddQuestion.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/questions/:questionId",
    name: "editQuestion",
    component: () => import("@/views/questions/EditQuestion.vue"),
    meta: { requiresAuth: true }
  },
  // Novas Rotas da Tarefa 3.1b / MiniProj2:
  {
    path: "/admin/sponsors",
    name: "listSponsors",
    component: () => import("@/views/sponsors/ListSponsors.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/experts",
    name: "listExperts",
    component: () => import("@/views/experts/ListExperts.vue"),
    meta: { requiresAuth: true }
  },
  {
    path: "*",
    name: "notfound",
    redirect: { name: "home" }
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!store.getters["auth/isUserLoggedIn"]) {
      next({ name: "login" });
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;
