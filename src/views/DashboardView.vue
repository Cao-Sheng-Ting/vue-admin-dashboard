<script setup lang="ts">
import { DASHBOARD_CARDS_CONFIG, DASHBOARD_CHART_CONFIG } from '@/constants/dashboard'
import { useDashboardStats } from '@/composables/useDashboardStats'
import BaseErrorState from '@/components/BaseErrorState.vue'
import { useUserStore } from '@/stores'

const { cardStatsMap, chartStatsMap, isLoading, isError, fetchAll } = useDashboardStats()
const statuses = DASHBOARD_CHART_CONFIG.find(item => item.key === 'projectStatus')
const skills = DASHBOARD_CHART_CONFIG.find(item => item.key === 'projectSkills')
const userStore = useUserStore()

const dashboardCards = computed(() => {
  return DASHBOARD_CARDS_CONFIG.map(card => ({
    ...card,
    items: card.items.map(item => ({
      ...item,
      value: cardStatsMap.value[item.key]
    }))
  }))
})

const dashboardCharts = computed(() => {
  const { statusStats, skillStats } = chartStatsMap.value

  const statusChart = statuses && statusStats.length ? {
    ...statuses,
    items: statusStats.map(stat => {
      const config = statuses.items.find(i => i.status === stat.name)

      return {
        status: config?.status ?? stat.name,
        label: config?.label ?? stat.name,
        color: config?.color ?? 'bg-slate-400',
        total: stat?.total ?? 0,
        percentage: stat?.percentage ?? 0
      }
    })
  } : null

  const skillsChart = skills && skillStats.length ? {
    label: skills.label,
    items: skillStats.map((current, index) => ({
      ...current,
      color: skills.colors[index]
    }))
  } : null

  return { statusChart, skillsChart }
})

watch(() => userStore.userInfo?.uid, () => fetchAll())

onMounted(async () => {
  await fetchAll()
})

</script>

<template>
  <div class="main-box bg-white flex-1 rounded p-6 flex flex-col gap-8">

    <div v-if="isLoading">
      <el-row :gutter="20" class="mb-10">
        <el-col :xs="12" :sm="8" :md="8" v-for="m in 3" :key="m">
          <el-card class="mb-3">
            <el-skeleton animated :rows="2"></el-skeleton>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :xs="24" :md="12" v-for="n in 2" :key="n">
          <el-card class="mb-3">
            <el-skeleton animated :rows="3"></el-skeleton>
          </el-card>
        </el-col>
      </el-row>

    </div>

    <BaseErrorState v-else-if="isError" :is-error="isError" error-description="儀表板資料載入失敗，請重新整理" @retry="fetchAll"
      class="w-full">
    </BaseErrorState>

    <div v-else>
      <el-row :gutter="20" class="mb-10">
        <el-col :xs="12" :sm="8" :md="8" v-for="card in dashboardCards" :key="card.group">
          <el-card class="mb-3">
            <h3 class="card-title text-lg font-bold pb-4">{{ card.groupLabel }}</h3>
            <div class="card-contents grid gap-3"
              :class="card.items.length > 1 ? 'grid-cols-3 justify-between' : 'justify-center'">
              <div v-for="item in card.items" :key="item.key" class="flex flex-col gap-2 items-center">
                <h5 class="whitespace-nowrap text-sm text-gray-400">{{ item.label }}</h5>
                <div class="text-3xl text-sky-800">{{ item.value }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="20">

        <el-col :span="24">
          <el-card class="mb-4">
            <div v-if="dashboardCharts.statusChart" class="flex flex-col gap-1">
              <h4 class="pb-2 text-lg">{{ dashboardCharts.statusChart.label }}</h4>
              <div class="flex h-7 rounded-full overflow-hidden">
                <div v-for="item in dashboardCharts.statusChart.items" :key="item.status"
                  class="flex justify-center items-center text-white" :class="item.color"
                  :style="{ width: `${item.percentage}%` }">{{ `${item.percentage}%` }}</div>
              </div>
              <div class="flex flex-row">
                <div v-for="item in dashboardCharts.statusChart.items" :key="item.status"
                  :style="{ width: `${item.percentage}%` }" class="flex justify-center text-sm gap-1">
                  <span class="whitespace-nowrap">{{ `${item.label}` }}</span>
                  <span class="text-sky-800">{{ item.total }}</span>
                </div>
              </div>
            </div>
            <el-empty v-else description="目前沒有專案資料"></el-empty>
          </el-card>
        </el-col>

        <el-col :xs="24" :md="12">
          <el-card class="mb-4">
            <div v-if="dashboardCharts.skillsChart" class="max-w-2xl">
              <h4 class="pb-2 text-lg">{{ dashboardCharts.skillsChart.label }}</h4>
              <div v-for="item in dashboardCharts.skillsChart.items" :key="item.name">
                <h5>{{ item.name }}</h5>
                <div class="flex gap-2">
                  <div class="h-5 rounded-full" :style="{ width: `${item.percentage}%` }" :class="item.color"></div>
                  <div class="text-emerald-800">{{ `${item.total}` }}</div>
                </div>
              </div>
            </div>
            <el-empty v-else description="目前沒有專案資料"></el-empty>
          </el-card>
        </el-col>

      </el-row>

    </div>

  </div>
</template>
