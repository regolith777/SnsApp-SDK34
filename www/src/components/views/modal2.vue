<template>
    <transition name="modal">
      <div class="modal-mask">
        <div class="modal-wrapper">
          <div class="modal-container2">
            <label >新規登録</label>
            <form class="form-horizontal" role="form">
    <div class="form-group">
      <div class="row">
     <div class="col-xs-5"><span class="required">名前</span></div>
     <div class="col-xs-6"><span class="required">性別</span></div>
    </div>
      <div class="col-xs-5">
          <input type="text" class="form-control" id="inputType" placeholder="名前" v-model="edit.Name">
      </div>
      <div class="col-xs-6">
            <label class="checkbox-inline">
                <input type="radio" id="one" value="male" v-model="edit.Sex">男
            </label>
　　　　　　　<label class="checkbox-inline">
                <input type="radio" id="two" value="female" v-model="edit.Sex">女
            </label>
      </div>
    </div>
    <div class="row">
     <div class="col-xs-4"><span class="required">県名</span></div>
     <div class="col-xs-6">     ひと言コメント</div>
    </div>
    <div class="form-group">
        <div class="col-xs-5">
            <select class="form-control" v-model="edit.Pref" >
              <option v-for="option in pref_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
        <div class="col-xs-3">
            <input type="text" class="form-control select-mini" id="inputType" placeholder="コメント"  v-model="edit.Comment">

        </div>
    </div>
     <div class="row">
     <div class="col-xs-5">身長</div><div class="col-xs-5">血液型</div>
    </div>
    <div class="form-group">
        <div class="col-xs-5">
            <select class="form-control select-mini" v-model="edit.Height" >
              <option v-for="option in height_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
      <div class="col-xs-5">
            <select class="form-control  select-mini" v-model="edit.BloodType" >
              <option v-for="option in blood_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
    </div>
     <div class="row">
     <div class="col-xs-6">見た目</div><div class="col-xs-5">職業</div>
     </div>
     <div class="form-group">
        <div class="col-xs-6">
            <select class="form-control" v-model="edit.Looks" >
              <option v-for="option in (edit.Sex == 'male' ? looks_options : looks_w_options)" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
      <div class="col-xs-5">
            <select class="form-control select-mini" v-model="edit.Ocupation" >
              <option v-for="option in ocupation_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
    </div>
     <div class="row">
        <div class="col-xs-5">誕生日</div>
     </div>
     <div class="row">
     <div class="col-xs-5 required">年</div>
     <div class="col-xs-3 required">月</div>
     <div class="col-xs-3 required">日</div>
    </div>
    
    <div class="form-group">
        <div class="col-xs-5">
            <select class="form-control select-mini" v-model="edit.BirthYear" >
              <option v-for="option in year_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
      <div class="col-xs-3">
            <select class="form-control select-mini" v-model="edit.BirthMonth" >
              <option v-for="option in month_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
      <div class="col-xs-3">
            <select class="form-control select-mini" v-model="edit.BirthDay" >
              <option v-for="option in day_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
            </div>
    </div>
     <div class="row">
     <div class="col-xs-4">結婚</div><div class="col-xs-6"><span class="required">   掲示板</span></div>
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
            <select class="form-control select-mini" v-model="edit.Genre" >
              <option v-for="option in bbs_options" v-bind:value="option.value">
                  {{ option.text }}
              </option>
            </select>
           </div>
    </div>
    <button   @click="registSubmit" type="submit" class="btn btn-default">登録</button>
</form>
          
          </div>
        </div>
      </div>
    </transition>
  </template>
<style>
.select-mini {
     width:auto !important;
}
.required{
color: #ff0000;
}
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
.modal-wrapper label{
  color:white;
}
.modal-container2 {
  width: 90%;
  overflow-y: auto;
  max-height: 600px;
  margin: 0px auto;
  padding: 20px 30px;
  background-color:palegreen;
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
import axios from 'axios'
import eventHub from "../../vue/eventhub/index";
//必須
const NEEDSKEY=
{
        Name: " ",
        Sex: " ",
        Pref: " ",
        BirthYear: " ",
        BirthMonth: " ",
        BirthDay: " "
};
export default {
  props: [ 'pattern' ],
   
  data: function() {
    return {
      edit: {
        Name: "",
        Sex: "",
        Pref: "",
        Genre: "",
        BirthYear: "",
        BirthMonth: "",
        BirthDay: "",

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
      needskey:NEEDSKEY,
      pref_options: PREFECT,
      bbs_options: BBS,
      height_options:HIGHT_RANK,
      blood_options:BLOOD_TYPE,
      age_options:AGE_TYPE,
      looks_options:LOOK_TYPE,
      looks_w_options:LOOK_TYPE_W,
      ocupation_options:JOB_KIND,
      marriage_options:MARIAGE_TYPE,
      year_options: BYEAR,
      month_options: BMONTH,
      day_options: BDAY,
      isValid: true,
      referrer:null

    };
  },
  methods: {
    isExpand: function() {
            return this.pattern == 'touroku2';
        
    },
    close: function() {
      eventHub.$emit("closeForm", "close");
      this.$emit("close");
    },
    registSubmit: function(event) {
      event.preventDefault();
      let params = new URLSearchParams();
      let isfill = true;
      for (var key in this.edit) {
        if (this.needskey[key] && !this.edit[key]) {
          isfill = false;
          break;
        } else if(this.edit[key]){
          params.append(key, this.edit[key]);
        }
      }
      var uuid = device.uuid;
      if(uuid){
         
         params.append("UDID", uuid);
      }
      params.append("D" , "1"); 
      if(this.referrer){
         params.append("referrer", this.referrer);
         //console.log("ref="+this.referrer);
      }
      if (isfill) {
        axios
          .post(API_URL + "ApUserRegist.php", params)
          .then(res => {
            this.sending = false;
           
           
            //console.log(res.status, res.statusText, res.data);
            // => 200, "OK", { message: "You just sent the data!" }
            if (typeof (res.data) !== 'undefined') {
               //正常なレスポンス
            localStorage.setItem(USERID, res.data.MemberId);
              if (typeof (res.data.Message) !== 'undefined' && res.data.Message){
                  navigator.notification.alert(res.data.Message,function(){},"");
                   var adjustEvent = new AdjustEvent("xfeulf");
                   Adjust.trackEvent(adjustEvent);
 
              }
            this.close();
            }else{
               //異常なレスポンス
              navigator.notification.alert("しばらくお待ちください",function(){},"");    
            }
          })
          .catch(error => {
            this.sending = false;
            throw error;
          });
      } else {
        navigator.notification.alert("必須項目をセットしてください",function(){},"");
       
        //this.close();
      }
    }
  },
  mounted: function() {
    //referer 取得
     var self = this;
    //prefs.getSharedPreferences('shared_preferences', 'MODE_PRIVATE', () => {
    //prefs.putString('pref_key', 'some text')
     window.applicationPreferences.get('referrer', function(value) {
          console.log(value);
          self.referrer = value;
      }, function(error) {
      // handle error
       console.log("error2")
      })
      
    }

};
</script>