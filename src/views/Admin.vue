<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="GESTÃO DO ANIMALEC" />

      <!-- Grelha de Acesso às 6 Entidades do Back-Office -->
      <b-row>
        <b-col cols="12" md="8" offset-md="2">
          <!-- Linha 1: Utilizadores e Animais -->
          <b-card-group deck>
            <AdminOptionBox
              routeName="listUsers"
              iconName="users"
              title="Utilizadores"
            />
            <AdminOptionBox
              routeName="listAnimals"
              iconName="dog"
              title="Animais"
            />
          </b-card-group>

          <!-- Linha 2: Quizzes e Questões -->
          <b-card-group deck class="mt-3">
            <AdminOptionBox
              routeName="listQuizzes"
              iconName="file-alt"
              title="Quizzes"
            />
            <AdminOptionBox
              routeName="listQuestions"
              iconName="question-circle"
              title="Questões"
            />
          </b-card-group>

          <!-- Linha 3: Novas Entidades Tarefa 3.1b (Patrocinadores e Especialistas) -->
          <b-card-group deck class="mt-3">
            <AdminOptionBox
              routeName="listSponsors"
              iconName="hand-holding-usd"
              title="Patrocinadores"
            />
            <AdminOptionBox
              routeName="listExperts"
              iconName="user-graduate"
              title="Especialistas"
            />
          </b-card-group>
        </b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import HeaderPage from "@/components/HeaderPage.vue";
import AdminOptionBox from "@/components/AdminOptionBox.vue";

export default {
  name: "Admin",
  components: {
    HeaderPage,
    AdminOptionBox
  }
};
</script>

<style scoped>
.page-section {
  padding: 40px 0;
}
</style>
