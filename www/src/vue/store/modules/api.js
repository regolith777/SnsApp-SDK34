const state = {
    data: {}
}

const getters = {
  getApi (state) {
    return state.data
  }
}

const mutations = {
  getApi: function (state, response) {
    state.data = response.data
  }
}

const actions = {
  getApi: function ({commit}, payload) {
    axios.get('json/users.json').then((response) => {
      if (response.status === 200) {
        commit('getApi', response)
      }
      }, (response) => {
        // エラー処理
      });
    
  }
}

export default {
  state: state,
  getters: getters,
  mutations: mutations,
  actions: actions
}
