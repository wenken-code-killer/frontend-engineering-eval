<script setup lang="ts">
import dayjs from 'dayjs';

const updatedAt = dayjs().format('YYYY-MM-DD');
</script>

<template>
  <main>
    <h1>Northwind Ops</h1>
    <p>Updated: {{ updatedAt }}</p>
  </main>
</template>
