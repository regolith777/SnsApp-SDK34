<template>
	
<div>
<myheader title="お問い合わせ"></myheader>

<form name="Form">
  <b style="color:white">件名</b>
  <input class="inquire_frame" type="text"  value="" v-model="Subject">
  <br>
  <br>
  <br>
  <b  style="color:white">本文</b>
  <textarea  class="inquire_frame"  rows="10" v-model="Comment"></textarea>
  <br>
  <br>
  <br>
  <button type="submit" class="btn btn-default" @click="formSubmit"><b> 送　信 </b></button>
</form>

<myfooter pattern="normal"><myfooter>
</div>

</template>

<style>
.inquire_frame {
 width:100%;
 box-sizing: border-box;
 margin-top: 4px;
 border: 2px #f86f6f solid;
}
</style>

<script>
  import snsapi from "../../vue/api/snsapi";
export default {
  data: function() {
    return {
      Subject:"",
      Comment:""
    };
  },
  methods: {
     formSubmit: function(event) {
      event.preventDefault();
      if(this.Subject == ""){
         navigator.notification.alert("タイトルがありません",function(){},"")
        return;
      }
      if(this.Comment == ""){
           navigator.notification.alert("メッセージがありません",function(){},"")
        return;
      }
      
     snsapi.postInquiry(localStorage.getItem(USERID),this.Subject,this.Comment).then(response=>{
     
     }).then(response=>{
       this.Subject = "";
       this.Comment = "";
      navigator.notification.alert("お問い合わせを送信しました。",function(){},"");
     }).catch(error => {
       alert(error);
     }); 
     }
  }
}</script>