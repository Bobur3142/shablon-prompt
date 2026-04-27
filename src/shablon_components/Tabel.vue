<template>
  <q-table
    flat
    bordered
    ref="table"
    :rows="rows"
    row-key="id"
    selection="none"
    :filter="filter"
    @request="getData"
    v-model:selected="selectedRows"
    v-model:pagination="pagination"
    style="height: calc(100vh - 291px);"
    class="my-sticky-header-table"
  >
    <template #no-data>
      <div v-if="!loading" class="flex items-center full-width gap-3">
        <q-icon name="mdi-close-box-multiple-outline" size="26px" />
        {{ t.data.noDataText }}
      </div>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import {ref, computed, onMounted, watch} from 'vue'
import { useComp } from "../composables/useComp";
import { urls } from "../boot/constants";
import { $axios } from "src/boot/axios";

const { tableFilterQuery, parsePaginationQuery, showError, formatDate } = useComp()
const apiUrl = urls.ApiName


// table
const rows = ref([] as any)
const selectedRows = ref([] as any)
const loading = ref(true)

const pagination = ref({
  descending: true,
  page: 1,
  rowsPerPage: 10,
  rowsNumber: 0
})

const defaultFilterData = {}

const filter = ref({...defaultFilterData} as any)

// table
async function getData(params: any) {
  loading.value = true
  pagination.value = params.pagination
  await $axios.get(apiUrl + tableFilterQuery(params.filter) + parsePaginationQuery(params.pagination))
    .then(res => {
      rows.value = res.data.rows
      pagination.value.rowsNumber = res.data.total
    })
    .catch(err => showError(err))
    .finally(() => loading.value = false)
}

// mounted
onMounted(async () => {
  await Promise.all([
  ]).finally(() => {
    getData({ filter: filter.value, pagination: pagination.value })
  })
})

</script>

<style></style>
