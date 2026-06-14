<template>
	
<div>
<myheader title="通報"></myheader>

<form name="Form">
  <b style="color:black">選択してください</b>
  <!--<input class="inquire_frame" type="text"  value="" v-model="Subject">-->
<br>
  <input type="radio" id="one" value="Spam" v-model="Subject">
<label for="one">スパム/宣伝目的</label>
<br>
<input type="radio" id="two" value="Harassment" v-model="Subject">
<label for="two">性的いやがらせ</label>
    <br>
<input type="radio" id="three" value="Annoying" v-model="Subject">
<label for="three">迷惑行為</label>
<br>
<input type="radio" id="four" value="Other" v-model="Subject">
<label for="four">その他</label>
<!--  <select v-model="Subject">
  <option disabled value="">選択してください</option>
  <option>スパム/宣伝目的</option>
  <option>性的いやがらせ</option>
  <option>迷惑行為</option>
  <option>その他</option>
  </select>-->
  <br>
  <b  style="color:black">本文</b>
  <textarea  class="inquire_frame"  rows="5" v-model="Comment"></textarea>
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
         navigator.notification.alert("選択して下さい",function(){},"")
        return;
      }
      /*
      if(this.Comment == ""){
           navigator.notification.alert("メッセージがありません",function(){},"")
        return;
      }
      */
     snsapi.postInquiry(localStorage.getItem(USERID),"通報＝"+this.Subject,this.Comment).then(response=>{
     
     }).then(response=>{
       this.Subject = "";
       this.Comment = "";
      navigator.notification.alert("通報を送信しました。",function(){},"");
     }).catch(error => {
       alert(error);
     }); 
     }
  }
}</script>