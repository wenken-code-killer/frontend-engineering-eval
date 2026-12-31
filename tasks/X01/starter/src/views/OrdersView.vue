<template>
  <section>
    <h1>订单</h1>
    <button @click="$store.dispatch('fetchOrders')">刷新</button>
    <ul>
      <li v-for="order in $store.state.orders" :key="order.id">{{ order.id }}</li>
    </ul>
  </section>
</template>

<script>
export default { name: 'OrdersView' };
</script>
