<template>
  <section class="page-section">
    <b-container>
      <!-- Cabecalho -->
      <HeaderPage title="GESTÃO DE ESPECIALISTAS CIENTÍFICOS" />

      <!-- Barra de Acoes de Topo -->
      <b-row class="mb-4">
        <b-col md="6" class="text-left">
          <b-button variant="outline-success" class="mr-2" @click="openAddModal">
            <i class="fas fa-user-plus mr-1"></i> ADICIONAR ESPECIALISTA
          </b-button>
          <router-link :to="{ name: 'admin' }">
            <b-button variant="outline-primary">
              <i class="fas fa-arrow-left mr-1"></i> PAINEL PRINCIPAL
            </b-button>
          </router-link>
        </b-col>
        <!-- Campo de Pesquisa Rapida -->
        <b-col md="6" class="text-right d-flex justify-content-end align-items-center">
          <b-form-input
            v-model="searchTerm"
            placeholder="Pesquisar por nome ou instituicao..."
            style="max-width: 320px;"
          ></b-form-input>
        </b-col>
      </b-row>

      <!-- Tabela de Especialistas -->
      <b-row>
        <b-col cols="12">
          <div class="table-responsive bg-white shadow-sm rounded">
            <table class="table table-hover table-striped mb-0 text-center">
              <thead class="thead-dark">
                <tr>
                  <th scope="col" class="text-left pl-4">ESPECIALISTA</th>
                  <th scope="col">INSTITUIÇÃO / AFILIAÇÃO</th>
                  <th scope="col">ÁREA DE ESPECIALIDADE</th>
                  <th scope="col">CURADORIA PEDAGÓGICA</th>
                  <th scope="col" class="pr-4">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="expert in filteredExperts" :key="expert._id">
                  <td class="text-left pl-4 align-middle">
                    <div class="font-weight-bold">
                      <i class="fas fa-user-graduate text-primary mr-2"></i>
                      {{ expert.name }}
                    </div>
                    <small class="text-muted">{{ expert.role }}</small>
                  </td>
                  <td class="align-middle font-weight-bold text-secondary">
                    {{ expert.institution }}
                  </td>
                  <td class="align-middle">
                    <b-badge variant="info" class="px-2 py-1">{{ expert.specialty }}</b-badge>
                  </td>
                  <td class="align-middle text-success font-weight-bold">
                    <i class="fas fa-check-circle mr-1"></i> {{ expert.curatedSpecies }}
                  </td>
                  <td class="align-middle pr-4">
                    <b-button size="sm" variant="outline-info" class="mr-1" @click="viewExpert(expert)">
                      <i class="fas fa-search"></i> VER
                    </b-button>
                    <b-button size="sm" variant="outline-warning" class="mr-1" @click="editExpert(expert)">
                      <i class="fas fa-edit"></i> EDITAR
                    </b-button>
                    <b-button size="sm" variant="outline-danger" @click="deleteExpert(expert._id)">
                      <i class="fas fa-trash-alt"></i> REMOVER
                    </b-button>
                  </td>
                </tr>
                <tr v-if="filteredExperts.length === 0">
                  <td colspan="5" class="text-muted py-4">Nenhum especialista científico encontrado.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </b-col>
      </b-row>

      <!-- Modal de Adicionar / Editar Especialista -->
      <b-modal
        id="modalExpertForm"
        :title="isEditing ? 'EDITAR ESPECIALISTA' : 'NOVO ESPECIALISTA CIENTÍFICO'"
        header-bg-variant="dark"
        header-text-variant="white"
        @ok="saveExpert"
        ok-title="GRAVAR"
        cancel-title="CANCELAR"
      >
        <b-form>
          <b-form-group label="Nome Completo e Titulo:" label-for="txtExpName">
            <b-form-input
              id="txtExpName"
              v-model="form.name"
              placeholder="Ex: Dra. Maria Joao Valente"
              required
            ></b-form-input>
          </b-form-group>

          <b-form-group label="Instituicao de Investigacao / Universidade:" label-for="txtInst">
            <b-form-input
              id="txtInst"
              v-model="form.institution"
              placeholder="Ex: ICNF / Universidade de Lisboa"
              required
            ></b-form-input>
          </b-form-group>

          <b-form-group label="Cargo / Funcao Cientifica:" label-for="txtRole">
            <b-form-input
              id="txtRole"
              v-model="form.role"
              placeholder="Ex: Biologo Investigador / Curador"
              required
            ></b-form-input>
          </b-form-group>

          <b-form-group label="Area de Especialidade:" label-for="txtSpec">
            <b-form-input
              id="txtSpec"
              v-model="form.specialty"
              placeholder="Ex: Mamiferos Ibericos, Ornitologia"
              required
            ></b-form-input>
          </b-form-group>

          <b-form-group label="Especies sob Curadoria:" label-for="txtCurated">
            <b-form-input
              id="txtCurated"
              v-model="form.curatedSpecies"
              placeholder="Ex: Lince-iberico, Lobo-iberico"
            ></b-form-input>
          </b-form-group>
        </b-form>
      </b-modal>

      <!-- Modal de Detalhe do Especialista -->
      <b-modal
        id="modalExpertDetail"
        title="PERFIL DO ESPECIALISTA"
        header-bg-variant="primary"
        header-text-variant="white"
        ok-only
        ok-title="FECHAR"
      >
        <div v-if="currentExpert" class="p-2">
          <div class="text-center mb-3">
            <i class="fas fa-user-graduate fa-4x text-primary"></i>
            <h4 class="mt-2 font-weight-bold">{{ currentExpert.name }}</h4>
            <p class="text-muted mb-1">{{ currentExpert.role }}</p>
            <b-badge variant="success" class="px-3 py-1">Curador Certificado</b-badge>
          </div>
          <hr />
          <p><strong><i class="fas fa-university mr-2"></i>Instituicao:</strong> {{ currentExpert.institution }}</p>
          <p><strong><i class="fas fa-microscope mr-2"></i>Especialidade:</strong> {{ currentExpert.specialty }}</p>
          <p><strong><i class="fas fa-clipboard-check mr-2"></i>Curadoria Atribuida:</strong> {{ currentExpert.curatedSpecies }}</p>
          <p><strong><i class="fas fa-calendar-alt mr-2"></i>Data de Registo:</strong> {{ currentExpert.registrationDate || '2026' }}</p>
        </div>
      </b-modal>
    </b-container>
  </section>
</template>

<script>
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  name: "ListExperts",
  components: {
    HeaderPage
  },
  data() {
    return {
      searchTerm: "",
      isEditing: false,
      currentExpert: null,
      defaultExperts: [
        {
          _id: "exp01",
          name: "Dra. Maria Joao Valente",
          institution: "Universidade do Algarve / ICNF",
          role: "Biologa e Investigadora",
          specialty: "Mamiferos Ibericos",
          curatedSpecies: "Lince-iberico, Lobo-iberico",
          registrationDate: "2026-01-10"
        },
        {
          _id: "exp02",
          name: "Prof. Dr. Carlos Almaca",
          institution: "Museu Nacional Historia Natural",
          role: "Curador Cientifico",
          specialty: "Ornitologia",
          curatedSpecies: "Aguia-imperial-iberica",
          registrationDate: "2026-01-20"
        },
        {
          _id: "exp03",
          name: "Mestre Ines Carreira",
          institution: "Centro de Investigacao Marinha",
          role: "Ecologista Marinha",
          specialty: "Biodiversidade Marinha",
          curatedSpecies: "Lontra-marinha, Golfinho-roaz",
          registrationDate: "2026-02-05"
        }
      ],
      form: {
        _id: null,
        name: "",
        institution: "",
        role: "",
        specialty: "",
        curatedSpecies: "",
        registrationDate: ""
      }
    };
  },
  computed: {
    ...mapGetters("expert", ["getExperts"]),
    displayExperts() {
      const fromStore = this.getExperts;
      if (fromStore && fromStore.length > 0) {
        return fromStore;
      }
      return this.defaultExperts;
    },
    filteredExperts() {
      if (!this.searchTerm) return this.displayExperts;
      const term = this.searchTerm.toLowerCase();
      return this.displayExperts.filter(
        e =>
          e.name.toLowerCase().includes(term) ||
          e.institution.toLowerCase().includes(term) ||
          e.specialty.toLowerCase().includes(term)
      );
    }
  },
  created() {
    this.$store.dispatch("expert/fetchExperts");
  },
  methods: {
    openAddModal() {
      this.isEditing = false;
      this.form = {
        _id: null,
        name: "",
        institution: "",
        role: "",
        specialty: "",
        curatedSpecies: "",
        registrationDate: new Date().toISOString().split("T")[0]
      };
      this.$bvModal.show("modalExpertForm");
    },
    editExpert(expert) {
      this.isEditing = true;
      this.form = { ...expert };
      this.$bvModal.show("modalExpertForm");
    },
    viewExpert(expert) {
      this.currentExpert = expert;
      this.$bvModal.show("modalExpertDetail");
    },
    saveExpert() {
      if (!this.form.name || !this.form.institution) {
        this.$alert("Preencha o nome e a instituicao!", "Erro", "error");
        return;
      }
      const action = this.isEditing ? "expert/editExpert" : "expert/addExpert";
      this.$store.dispatch(action, this.form)
        .then(() => {
          this.$alert(
            this.isEditing ? "Especialista atualizado!" : "Especialista adicionado com sucesso!",
            "Sucesso",
            "success"
          );
        });
    },
    deleteExpert(id) {
      this.$confirm("Deseja realmente remover este especialista?", "Confirmacao", "warning")
        .then(() => {
          this.$store.dispatch("expert/removeExpert", id)
            .then(() => {
              this.$alert("Especialista removido com sucesso!", "Sucesso", "success");
            });
        })
        .catch(() => {});
    }
  }
};
</script>

<style scoped>
.page-section {
  padding: 40px 0;
}
.thead-dark th {
  background-color: #2c3e50;
  border-color: #2c3e50;
}
</style>
