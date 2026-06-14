const state = {
  language: ''
  ,Sex:''
  ,Photo:''
  ,InfoCnt:0
  ,CommentCnt:0
}

const getters = {
  getLanguage (state) {
    return state.language
  }
  ,
  getSex(state) { return state.Sex }
  ,
  getInfoCnt(state) { return state.InfoCnt }
  ,
  getCommentCnt(state) { return state.CommentCnt }
}

const mutations = {
  setLanguage: function (state, payload) {
    state.language = payload
  }
  , setSex: function (state, payload) {
    state.Sex = payload
  }
  , setInfoCnt: function (state, payload) {
    state.InfoCnt = payload
  }
  , setCommentCnt: function (state, payload) {
    state.CommentCnt = payload
  }
}

const actions = {
  updateLanguage: function ({commit}, payload) {
    commit('setLanguage', payload)
  }
  ,updateSex: function ({commit}, payload) {
    commit('setSex', payload)
  }
  ,updateInfoCnt: function ({commit}, payload) {
    commit('setInfoCnt', payload)
  }
  ,updateCommentCnt: function ({commit}, payload) {
    commit('setCommentCnt', payload)
  }
}

export default {
  state: state,
  getters: getters,
  mutations: mutations,
  actions: actions
}
