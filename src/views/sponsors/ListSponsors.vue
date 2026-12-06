<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="GESTÃO DE PATROCINADORES" />

      <!-- Barra de Acoes de Topo -->
      <b-row class="mb-4">
        <b-col md="6" class="text-left">
          <b-button variant="outline-success" class="mr-2" @click="openAddModal">
            <i class="fas fa-plus mr-1"></i> ADICIONAR PATROCINADOR
          </b-button>
          <router-link :to="{ name: 'admin' }">
            <b-button variant="outline-primary">
              <i class="fas fa-arrow-left mr-1"></i> PAINEL PRINCIPAL
            </b-button>
          </router-link>
        </b-col>
        <!-- Filtros rapidos por Escalao -->
        <b-col md="6" class="text-right d-flex justify-content-end align-items-center">
          <span class="mr-2 font-weight-bold text-muted">Filtrar Escalão:</span>
          <b-form-select v-model="filterCategory" style="max-width: 180px;">
            <option value="todos">Todos os Escalões</option>
            <option value="Ouro">Ouro</option>
            <option value="Prata">Prata</option>
            <option value="Bronze">Bronze</option>
          </b-form-select>
        </b-col>
      </b-row>

      <!-- Tabela com padrao BootstrapVue / Animalec -->
      <b-row>
        <b-col cols="12">
          <div class="table-responsive bg-white shadow-sm rounded">
            <table class="table table-hover table-striped mb-0 text-center">
              <thead class="thead-dark">
                <tr>
                  <th scope="col" class="text-left pl-4">NOME DO PATROCINADOR</th>
                  <th scope="col">ESCALÃO</th>
                  <th scope="col">ESPÉCIE PATROCINADA</th>
                  <th scope="col">DATA ADESÃO</th>
                  <th scope="col" class="pr-4">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="sponsor in filteredSponsors" :key="sponsor._id">
                  <td class="text-left pl-4 align-middle font-weight-bold">
                    <i class="fas fa-hand-holding-usd text-warning mr-2"></i>
                    {{ sponsor.name }}
                  </td>
                  <td class="align-middle">
                    <span :class="['badge-tier', getBadgeTierClass(sponsor.category)]">{{ sponsor.category }}</span>
                  </td>
                  <td class="align-middle text-success font-weight-bold">
                    <i class="fas fa-paw mr-1"></i> {{ sponsor.animal }}
                  </td>
                  <td class="align-middle text-muted">{{ sponsor.donationDate || '2026' }}</td>
                  <td class="align-middle pr-4">
                    <b-button size="sm" variant="outline-info" class="mr-1" @click="viewSponsor(sponsor)">
                      <i class="fas fa-search"></i> VER
                    </b-button>
                    <b-button size="sm" variant="outline-warning" class="mr-1" @click="editSponsor(sponsor)">
                      <i class="fas fa-edit"></i> EDITAR
                    </b-button>
                    <b-button size="sm" variant="outline-danger" @click="deleteSponsor(sponsor._id)">
                      <i class="fas fa-trash-alt"></i> REMOVER
                    </b-button>
                  </td>
                </tr>
                <tr v-if="filteredSponsors.length === 0">
                  <td colspan="5" class="text-muted py-4">Nenhum patrocinador registado.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </b-col>
      </b-row>

      <!-- Modal de Adicao / Edicao -->
      <b-modal
        id="modalSponsorForm"
        :title="isEditing ? 'EDITAR PATROCINADOR' : 'NOVO PATROCINADOR'"
        header-bg-variant="dark"
        header-text-variant="white"
        @ok="saveSponsor"
        ok-title="GRAVAR"
        cancel-title="CANCELAR"
      >
        <b-form>
          <b-form-group label="Nome da Entidade / Empresa:" label-for="txtSponsorName">
            <b-form-input
              id="txtSponsorName"
              v-model="form.name"
              placeholder="Ex: Entidade Mecenas"
              required
            ></b-form-input>
          </b-form-group>

          <b-form-group label="Escalão de Patrocínio:" label-for="selCategory">
            <b-form-select id="selCategory" v-model="form.category" required>
              <option value="Ouro">Ouro (Destaque Principal)</option>
              <option value="Prata">Prata (Destaque Médio)</option>
              <option value="Bronze">Bronze (Apoio Base)</option>
            </b-form-select>
          </b-form-group>

          <b-form-group label="Espécie Animal Patrocinada:" label-for="txtAnimal">
            <b-form-input
              id="txtAnimal"
              v-model="form.animal"
              placeholder="Ex: Lince-ibérico, Lontra-marinha"
              required
            ></b-form-input>
          </b-form-group>
        </b-form>
      </b-modal>

      <!-- Modal de Detalhes -->
      <b-modal
        id="modalSponsorDetail"
        title="FICHA DO PATROCINADOR"
        header-bg-variant="primary"
        header-text-variant="white"
        ok-only
        ok-title="FECHAR"
      >
        <div v-if="currentSponsor" class="p-2">
          <div class="text-center mb-3">
            <i class="fas fa-award fa-4x text-warning"></i>
            <h4 class="mt-2 font-weight-bold">{{ currentSponsor.name }}</h4>
            <span :class="['badge-tier', getBadgeTierClass(currentSponsor.category)]">Escalão {{ currentSponsor.category }}</span>
          </div>
          <hr />
          <p><strong><i class="fas fa-paw mr-2"></i>Espécie Protegida:</strong> {{ currentSponsor.animal }}</p>
          <p><strong><i class="fas fa-calendar-alt mr-2"></i>Data de Inscrição:</strong> {{ currentSponsor.donationDate || '2026' }}</p>
        </div>
      </b-modal>
    </b-container>
  </section>
</template>

<script>
import HeaderPage from "@/components/HeaderPage.vue";
import { mapGetters } from "vuex";

export default {
  name: "ListSponsors",
  components: {
    HeaderPage
  },
  data() {
    return {
      filterCategory: "todos",
      isEditing: false,
      currentSponsor: null,
      defaultSponsors: [
        {
          _id: "sp01",
          name: "Oceanário de Lisboa",
          category: "Ouro",
          animal: "Lontra-marinha",
          donationDate: "2026-01-15"
        },
        {
          _id: "sp02",
          name: "Fundação Gulbenkian",
          category: "Prata",
          animal: "Lince-ibérico",
          donationDate: "2026-02-10"
        },
        {
          _id: "sp03",
          name: "Associação Biológica Sintra",
          category: "Bronze",
          animal: "Lobo-ibérico",
          donationDate: "2026-03-01"
        }
      ],
      form: {
        _id: null,
        name: "",
        category: "Ouro",
        animal: "",
        donationDate: ""
      }
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getSponsors"]),
    displaySponsors() {
      const fromStore = this.getSponsors;
      if (fromStore && fromStore.length > 0) {
        return fromStore;
      }
      return this.defaultSponsors;
    },
    filteredSponsors() {
      if (this.filterCategory === "todos") {
        return this.displaySponsors;
      }
      return this.displaySponsors.filter(s => s.category === this.filterCategory);
    }
  },
  created() {
    this.$store.dispatch("sponsor/fetchSponsors");
  },
  methods: {
    getBadgeTierClass(category) {
      if (category === "Ouro") return "tier-gold";
      if (category === "Prata") return "tier-silver";
      return "tier-bronze";
    },

    getBadgeVariant(category) {
      if (category === "Ouro") return "warning";
      if (category === "Prata") return "secondary";
      return "dark";
    },
    openAddModal() {
      this.isEditing = false;
      this.form = {
        _id: null,
        name: "",
        category: "Ouro",
        animal: "",
        donationDate: new Date().toISOString().split("T")[0]
      };
      this.$bvModal.show("modalSponsorForm");
    },
    editSponsor(sponsor) {
      this.isEditing = true;
      this.form = { ...sponsor };
      this.$bvModal.show("modalSponsorForm");
    },
    viewSponsor(sponsor) {
      this.currentSponsor = sponsor;
      this.$bvModal.show("modalSponsorDetail");
    },
    saveSponsor() {
      if (!this.form.name || !this.form.animal) {
        this.$alert("Preencha o nome e o animal associado!", "Erro", "error");
        return;
      }
      const action = this.isEditing ? "sponsor/editSponsor" : "sponsor/addSponsor";
      this.$store.dispatch(action, this.form)
        .then(() => {
          this.$alert(
            this.isEditing ? "Patrocinador atualizado!" : "Patrocinador adicionado com sucesso!",
            "Sucesso",
            "success"
          );
        });
    },
    deleteSponsor(id) {
      this.$confirm("Deseja realmente remover este patrocinador?", "Confirmação", "warning")
        .then(() => {
          this.$store.dispatch("sponsor/removeSponsor", id)
            .then(() => {
              this.$alert("Patrocinador removido com sucesso!", "Sucesso", "success");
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

.badge-tier {
  display: inline-block;
  padding: 0.35rem 0.75rem;
  font-size: 0.85rem;
  font-weight: 700;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.tier-gold {
  background: linear-gradient(135deg, #ffd700 0%, #e6b800 100%);
  color: #212529;
  border: 1px solid #d4ac0d;
  box-shadow: 0 1px 3px rgba(212, 172, 13, 0.4);
}
.tier-silver {
  background: linear-gradient(135deg, #f8f9fa 0%, #ced4da 100%);
  color: #343a40;
  border: 1px solid #adb5bd;
  box-shadow: 0 1px 3px rgba(173, 181, 189, 0.4);
}
.tier-bronze {
  background: linear-gradient(135deg, #e59866 0%, #ba4a00 100%);
  color: #ffffff;
  border: 1px solid #935116;
  box-shadow: 0 1px 3px rgba(186, 74, 0, 0.4);
}

</style>
