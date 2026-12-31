import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
  state: { orders: [], loading: false },
  mutations: {
    setOrders(state, orders) { state.orders = orders; },
    setLoading(state, loading) { state.loading = loading; },
  },
  actions: {
    async fetchOrders({ commit }) {
      commit('setLoading', true);
      try {
        const response = await fetch('/api/orders');
        commit('setOrders', await response.json());
      } finally {
        commit('setLoading', false);
      }
    },
  },
});
