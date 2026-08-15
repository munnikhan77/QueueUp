<template>
  <div class="aet">
    <div v-if="loading" class="aet__state">Loading…</div>
    <div v-else-if="error" class="aet__state aet__state--error">{{ error }}</div>
    <div v-else-if="!items.length" class="aet__state">{{ emptyText || 'Nothing here yet.' }}</div>

    <table v-else class="aet__table">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
          <th class="aet__actions-head">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td v-for="col in columns" :key="col.key">
            <slot :name="`cell-${col.key}`" :item="item">{{ item[col.key] }}</slot>
          </td>
          <td class="aet__actions">
            <slot name="actions" :item="item" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  items: any[]
  columns: { key: string; label: string }[]
  loading?: boolean
  error?: string
  emptyText?: string
}>()
</script>

<style scoped>
.aet {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
}

.aet__state {
  padding: 40px 20px;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 14px;
}

.aet__state--error {
  color: #f87171;
}

.aet__table {
  width: 100%;
  border-collapse: collapse;
}

.aet__table th {
  text-align: left;
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--color-text-subtle);
  padding: 12px 16px;
  background: #121320;
  border-bottom: 1px solid var(--color-border);
  white-space: nowrap;
}

.aet__table td {
  padding: 12px 16px;
  font-size: 13.5px;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
  vertical-align: middle;
}

.aet__table tr:last-child td {
  border-bottom: none;
}

.aet__table tr:hover td {
  background: rgba(255, 255, 255, 0.02);
}

.aet__actions-head {
  text-align: right;
}

.aet__actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
</style>
