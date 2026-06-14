<template>
    <transition name="modal">
      <div class="modal-mask">
        <div class="modal-wrapper">
          <div class="modal-container2">
            <label >詳細検索</label>
            <form class="form-horizontal" role="form">
    <div class="form-group">
      <div class="col-xs-5">
          <input type="text" class="form-control" id="inputType" placeholder="名前"  v-model="edit.Name">
      </div>
      <div class="col-xs-5">
        {{edit.Sex=='male' ? "男性":"女性"}}
         
      </div>
    </div>
    <div class="row">
     <div class="col-xs-5">県名</div><div class="col-xs-5">掲示板</div>
    </div>
    <div class="form-group">
        <div class="col-xs-5">
            <select class="form-control" v-model="edit.Pref" >
              <option v-for="option in pref_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
        <div class="col-xs-5">
            <select class="form-control" v-model="edit.Genre" >
              <option v-for="option in bbs_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
        </div>
    </div>
     <div class="row">
     <div class="col-xs-5">身長</div><div class="col-xs-4">血液型</div>
    </div>
    <div class="form-group">
        <div class="col-xs-5">
            <select class="form-control" v-model="edit.Height" >
              <option v-for="option in height_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
      <!--<div class="col-xs-3">
          <input type="text" class="form-control" id="inputType" placeholder="kg">
      </div>-->
      <div class="col-xs-4">
            <select class="form-control" v-model="edit.BloodType" >
              <option v-for="option in blood_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
    </div>
     <div class="row">
     <div class="col-xs-6">見た目</div><div class="col-xs-4">職業</div>
     </div>
     <div class="form-group">
        <div class="col-xs-6">
            <select class="form-control" v-model="edit.Looks" >
            　<option v-for="option in (edit.Sex == 'female' ? looks_options : looks_w_options)" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
      <div class="col-xs-4">
            <select class="form-control" v-model="edit.Ocupation" >
              <option v-for="option in ocupation_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
    </div>
     <div class="row">
     <div class="col-xs-4">年齢</div>
    </div>
    
    <div class="form-group">
        <div class="col-xs-5">
            <select class="form-control" v-model="edit.fromAge" >
              <option v-for="option in age_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
      <div class="col-xs-1">
          ～
      </div>
      <div class="col-xs-5">
            <select class="form-control" v-model="edit.toAge" >
              <option v-for="option in age_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
    </div>
     <div class="row">
     <div class="col-xs-5">結婚</div><div class="col-xs-5">ID</div>
     </div>
    <div class="form-group">
      <div class="col-xs-5">
         <select class="form-control" v-model="edit.Marriage" >
              <option v-for="option in marriage_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
        　</select>
    
      </div>
      <div class="col-xs-5">
          <input type="text" class="form-control" id="inputType" placeholder="ID"  v-model="edit.Id">
      </div>
    </div>
    <button   @click="formSubmit" type="submit" class="btn btn-default">検索</button>
    <button style="color:black" class="modal-default-button" @click="close2">close</button>
</form>
          
          </div>
        </div>
      </div>
    </transition>
  </template>
<style>
.modal-mask {
  position: fixed;
  z-index: 9998;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: table;
  transition: opacity 0.3s ease;
}

.modal-wrapper {
  display: table-cell;
  vertical-align: middle;
}

.modal-container2 {
  width: 90%;
  overflow-y: auto;
  max-height: 600px;
  margin: 0px auto;
  padding: 20px 30px;
  background-color:lightblue;
  border-radius: 2px;
  border: groove 2px black;
  box-shadow: 0 2px 8px rgba(244, 244, 244, 0.33);
  transition: all 0.3s ease;
  font-family: Helvetica, Arial, sans-serif;
  color:black;
}

.modal-header h3 {
  margin-top: 0;
  color: #42b983;
}

.modal-body {
  margin: 20px 0;
}

.modal-default-button {
  float: right;
}

/*
 * The following styles are auto-applied to elements with
 * transition="modal" when their visibility is toggled
 * by Vue.js.
 *
 * You can easily play with the modal transition by editing
 * these styles.
 */

.modal-enter {
  opacity: 0;
}

.modal-leave-active {
  opacity: 0;
}

.modal-enter .modal-container,
.modal-leave-active .modal-container {
  -webkit-transform: scale(1.1);
  transform: scale(1.1);
}
</style>
<script>
import axios from "axios";
import eventHub from "../../vue/eventhub/index";

export default {
  data: function() {
    return {
      edit: {
        Id:"",
        Name: "",
        Sex: "",
        Pref: "",
        Genre: "",
        fromAge: "",
        toAge: "",
        Height: "",
        Weight: "",
        BloodType: "",
        Looks: "",
        Comment: "",
        Ocupation: "",
        Income: "",
        Marriage: ""
      },
      pref_options: PREFECT,
      bbs_options: BBS,
      height_options:HIGHT_RANK,
      blood_options:BLOOD_TYPE,
      age_options:AGE_TYPE,
      looks_options:LOOK_TYPE_W,
      looks_w_options:LOOK_TYPE,
      ocupation_options:JOB_KIND,
      marriage_options:MARIAGE_TYPE
    };
  },
  methods: {
    close: function(event) {
      event.preventDefault();
      eventHub.$emit("closeForm",this.edit);
      this.$emit("close");
    },
    close2: function(event) {
      event.preventDefault();
      eventHub.$emit("closeForm","close");
      this.$emit("close");
    },
    formSubmit: function(event) {
      event.preventDefault();
      this.close(event);
    }
  }
  ,mounted: function () {
　　　//alert(this.$store.getters.getSex);
      this.edit.Sex = this.$store.getters.getSex == "male" ? "female":"male";
    }
};
</script>