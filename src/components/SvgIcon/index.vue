<template>
  <div>
    <svg>
      <use :xlink:href="prefix + name"></use>
    </svg>
  </div>
 </template>

<script setup lang="ts">

defineProps({
    // 图标前缀
  prefix: {
    type: String,
    default: '#icon-'
  },
    // 图标名称
  name: String
})
</script>

<style scoped></style>
