<script setup lang="ts">
import { computed, ref } from 'vue'
import DocPage from '@/components/DocPage.vue'
import MarkdownView from '@/components/MarkdownView.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import recordsDoc from '@/content/records.md'
import borrowsDoc from '@/content/records-borrows.md'
import { borrows, records, statusMeta, type ReviewStatus } from '@/config/records'
import { site } from '@/config/site'

type TabKey = 'houses' | 'pets' | 'borrows'

const tab = ref<TabKey>('houses')

const houseGroups = computed(() => records.filter((group) => group.houses.length > 0))
const petGroups = computed(() => records.filter((group) => group.pets.length > 0))

const tabs = computed(() => [
  {
    key: 'houses' as TabKey,
    label: '房屋 / 建筑',
    count: houseGroups.value.reduce((total, group) => total + group.houses.length, 0)
  },
  {
    key: 'pets' as TabKey,
    label: '宠物',
    count: petGroups.value.reduce((total, group) => total + group.pets.length, 0)
  },
  { key: 'borrows' as TabKey, label: '租借记录', count: borrows.length }
])

const legend = Object.keys(statusMeta) as ReviewStatus[]
</script>

<template>
  <DocPage :doc="recordsDoc" eyebrow="服务器文档 · 备案">
    <section class="records">
      <div class="records__legend">
        <span class="records__legend-label">审核状态</span>
        <StatusBadge v-for="status in legend" :key="status" :status="status" />
      </div>

      <div class="records__tabs" role="tablist" aria-label="备案分类">
        <button
          v-for="item in tabs"
          :key="item.key"
          type="button"
          role="tab"
          class="records__tab"
          :class="{ 'is-active': tab === item.key }"
          :aria-selected="tab === item.key"
          @click="tab = item.key"
        >
          {{ item.label }}
          <span class="records__count">{{ item.count }}</span>
        </button>
      </div>

      <!-- 房屋 -->
      <div v-if="tab === 'houses'" role="tabpanel" class="records__panel">
        <div v-for="group in houseGroups" :key="group.player" class="records__group">
          <h3 class="records__player">
            <span class="records__player-mark" aria-hidden="true" />
            {{ group.player }}
            <span class="records__player-count">{{ group.houses.length }} 项</span>
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>名称</th>
                  <th>类型</th>
                  <th>开放状态</th>
                  <th>审核状态</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in group.houses" :key="`${item.name}-${index}`">
                  <td :class="{ 'is-private': item.private }">{{ item.name }}</td>
                  <td :class="{ 'is-private': item.private }">{{ item.type }}</td>
                  <td :class="{ 'is-private': item.private }">{{ item.access }}</td>
                  <td><StatusBadge :status="item.status" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 宠物 -->
      <div v-else-if="tab === 'pets'" role="tabpanel" class="records__panel">
        <div v-for="group in petGroups" :key="group.player" class="records__group">
          <h3 class="records__player">
            <span class="records__player-mark" aria-hidden="true" />
            {{ group.player }}
            <span class="records__player-count">{{ group.pets.length }} 项</span>
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>名称</th>
                  <th>类型</th>
                  <th>居所</th>
                  <th>审核状态</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in group.pets" :key="`${item.name}-${index}`">
                  <td class="is-name">{{ item.name }}</td>
                  <td>{{ item.type }}</td>
                  <td>{{ item.home }}</td>
                  <td><StatusBadge :status="item.status" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 租借 -->
      <div v-else role="tabpanel" class="records__panel">
        <MarkdownView :doc="borrowsDoc" />

        <div v-if="borrows.length === 0" class="records__empty">
          <span class="records__empty-block" aria-hidden="true" />
          <p class="records__empty-title">暂无租借记录</p>
          <p class="records__empty-desc">
            当前没有正在生效的租借。新记录会在服主确认后登记于此。
          </p>
        </div>

        <div v-else class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>出租人</th>
                <th>租借人</th>
                <th>物品及数量</th>
                <th>截止时间</th>
                <th>利息</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in borrows" :key="index">
                <td class="is-name">{{ item.lender }}</td>
                <td>{{ item.borrower }}</td>
                <td>{{ item.item }}</td>
                <td>{{ item.due }}</td>
                <td>{{ item.interest }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p class="records__footnote">
        数据最后更新：{{ site.recordsUpdated }} · 新增备案请微信联系服主登记。
      </p>
    </section>
  </DocPage>
</template>

<style scoped>
.records {
  margin-top: 40px;
}

.records__legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border: 2px dashed var(--border);
  background: var(--surface);
}

.records__legend-label {
  font-family: var(--font-pixel);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-right: 4px;
}

/* ---------- Tabs ---------- */

.records__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 22px 0 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--border);
}

.records__tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border: 2px solid var(--border);
  border-radius: 2px;
  background: var(--surface);
  color: var(--text-dim);
  font-size: 13.5px;
  font-weight: 800;
  cursor: pointer;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease,
    transform 0.1s ease;
}

.records__tab:hover {
  color: var(--text);
  border-color: var(--border-strong);
}

.records__tab.is-active {
  color: var(--on-accent);
  background: var(--grass);
  border-color: var(--ink);
  box-shadow: 0 3px 0 var(--grass-deep);
}

.records__count {
  padding: 0 6px;
  border: 1px solid currentColor;
  font-family: var(--font-pixel);
  font-size: 10px;
  opacity: 0.75;
}

/* ---------- 分组 ---------- */

.records__group + .records__group {
  margin-top: 28px;
}

.records__player {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.records__player-mark {
  width: 12px;
  height: 12px;
  background: var(--grass);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.3), inset 0 -2px 0 rgba(0, 0, 0, 0.28);
}

.records__player-count {
  margin-left: 2px;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.08em;
  color: var(--text-faint);
}

/* ---------- 表格 ---------- */

.table-wrap {
  overflow-x: auto;
  border: 2px solid var(--border);
  background: var(--surface);
  box-shadow: 4px 4px 0 var(--shadow-soft);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
  min-width: 520px;
}

.data-table thead th {
  padding: 10px 14px;
  background: var(--surface-3);
  border-bottom: 2px solid var(--border);
  color: var(--text);
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-align: left;
  white-space: nowrap;
}

.data-table tbody td {
  padding: 10px 14px;
  border-top: 1px solid var(--border);
  color: var(--text-dim);
  vertical-align: middle;
}

.data-table tbody tr:first-child td {
  border-top: 0;
}

.data-table tbody tr:nth-child(even) {
  background: color-mix(in srgb, var(--surface-2) 65%, transparent);
}

.data-table tbody tr:hover {
  background: color-mix(in srgb, var(--surface-3) 70%, transparent);
}

.data-table .is-name {
  color: var(--text);
  font-weight: 700;
}

.data-table .is-private {
  color: var(--redstone);
  font-weight: 800;
}

/* ---------- 空状态 ---------- */

.records__empty {
  margin-top: 18px;
  padding: 36px 24px;
  border: 2px dashed var(--border);
  background: var(--surface);
  text-align: center;
}

.records__empty-block {
  display: block;
  width: 34px;
  height: 34px;
  margin: 0 auto 14px;
  background: var(--surface-3);
  border: 2px solid var(--border-strong);
  box-shadow: inset 0 4px 0 rgba(255, 255, 255, 0.08), inset 0 -4px 0 rgba(0, 0, 0, 0.22);
}

.records__empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: var(--text);
}

.records__empty-desc {
  margin: 8px auto 0;
  max-width: 40ch;
  color: var(--text-faint);
  font-size: 13px;
}

.records__footnote {
  margin: 24px 0 0;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  color: var(--text-faint);
  font-size: 12px;
}

@media (max-width: 640px) {
  .records__tab {
    flex: 1 1 auto;
    justify-content: center;
  }
}
</style>
