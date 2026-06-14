<template>
<div>
<myheader title="マイページ"></myheader>
<div id="contentsArea_m">

<div class="top_profile2">
<img class="text_float user_img" v-bind:src='result.PhotoUrl' width="85" height="85" alt="写真" /><p class="text_left">ニックネーム◇{{result.Name}}<br />
お客様ID◇{{result.UserId}}<br />
県名◇{{result.Pref}}<br />
POINT◇{{result.Point}}<br />
お知らせ　（{{$store.getters.getInfoCnt}}）件</br>
</div>
<div id="main_menu">
  <img src="img/top/topmenu.png" usemap="#ImageMap" width="100%" />
<map name="ImageMap">
  <area v-for="question in quiz" 
          :shape="question.shape" 
          :coords="question.coords"
          @click="selectMenu(question.answer)"/>
 </map>
 <div id="info" class="comment" v-if="infocount > 0">
    <div class="diamond__inner">
       <span>{{infocount}}</span>
    </div>
</div>
</div>
<myfooter pattern="normal"><myfooter>
</div>
</template>
<style>
#main_menu{
  padding-top:1%;
}
#main_menu{
  position:relative;
}
#comment{
  position:absolute;
  top:58px;
  left:58%;
  /*background-color: red;*/
  color:white;
}
#info{
  position:absolute;
  top:60%;
  left:20%;
  /*background-color: red;*/
  color:white;
}
#main_menu .comment span{
  position:absolute;
  top:4px;
  left:8px;
  z-index: 1;
}
#contentsArea_m{
   position:absolute;
   top:44px;
    background-image: url('img/top/topbg2.png');
    background-size:contain;
    background-repeat:repeat-y;
    width: 100%;
    height: 100%;
}
.top_profile2{
    margin-top: 20%;
    margin-left: 2%;
    padding-top: 3%;
    padding-left: 10%;
    font-size: 16px;
    background-image: url('img/top/topwaku.png');
    background-size: cover;
    width: 95%;
    height: 22%;

}
.text_left{
    color:white;
}
.diamond__inner {
  width: 0;
  height: 0;
  border-top: 15px solid transparent;
  border-right: 15px solid #ff0000;
  border-bottom: 15px solid transparent;
  border-left: 0 solid transparent;
}

.diamond__inner:after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 15px;
  width: 0;
  height: 0;
  margin: auto 0;
  border-top: 15px solid transparent;
  border-right: 0 solid transparent;
  border-bottom: 15px solid transparent;
  border-left: 15px solid #ff0000;
}

.diamond__inner p {
  position: absolute;
  top: 0;
  left: 0;
  width: 15px;
  height: 15px;
  line-height: 15px;
  text-align: center;
  color: #fff;
  z-index: 1;
}
</style>
<script>
import axios from 'axios'
import snsapi from "../../vue/api/snsapi";
import eventHub from '../../vue/eventhub/index'
export default {
  data: function() {
    return {
      API_URL2:BASE_SCHEME + "online.twopeace.talkrainbow/sns/",
      nowDate:"",
      cacheMinite:"00",
      infocount:InfoCnt,
      comment:CommentCnt,
      result: { UserId: "", Name: "", Point: "", Photo: "", PhotoUrl: "" ,Pref:""}, //取得結果格納用
      quiz:  []
    };
  },
   created: function () {
     this.nowDate = (new Date()).getTime();
　　　// ※メソッドの登録。実際に呼ばれるのは以下のmethods内
      eventHub.$on('closeForm', this.setDetail);
    },
  methods: {
    createCoord:function(){
      //console.log(this.quiz.question);
      console.log(this.API_URL2);
      var scale = window.innerWidth/760;
      var questions =  [
         {
          coords:"28,10,204,215",
          shape:"rect",
          answer: "/law"
        },
        {
          coords:"290,12,480,216",
          shape:"rect",
           answer: "/detailsearch"
        },
        {
           coords:"559,9,742,215",
          shape:"rect",
          answer: "/qa"
        },
        {
          coords:"19,269,224,465",
          shape:"rect",
          answer: "/notice"
        },
        {
           coords:"295,268,481,465",
          shape:"rect",
          answer: "/inquire"
        },
        {
           coords:"557,261,756,473",
          shape:"rect",
           answer: "/profile"
        }
        ];
        for (var i=0;i<questions.length;i++){
          var coods = questions[i].coords.split(',');
          var coods2 = coods[0]*scale +","+coods[1]*scale+","+coods[2]*scale+","+coods[3]*scale;
          questions[i].coords = coods2;
        }
        this.quiz=questions;
    },
    setDetail:function(comment){
      console.log("--called"+comment);
      var myid = localStorage.getItem(USERID);
       if (myid) {
         this.getData(myid);
       }
    },
    selectMenu: function(menuid){
      //alert(menuid);
      this.$router.push(menuid)
    } ,
    getData: function(myid) {
        snsapi.getUserInfo(myid).then( response=>{
        
        //this.Name = response.Name;
        //this.Photo = response.Photo;
         this.result.Photo = response.Photo;
         this.result.Point = response.Point;
         this.result.Name = response.Name;
         this.result.Pref = response.Pref;
         this.result.UserId = response.UserId;
         this.$store.commit('setSex', response.Sex);
        return  snsapi.getPhoto(response.UserId,response.Photo,true);
     }).then(response=>{
        if(BASE_SCHEME == "https://" && response.Url.indexOf( 'http://' ) >=0){
         response.Url = response.Url.replace( 'http://', 'https://' );
       }
       this.result.PhotoUrl = response.Url+"?"+this.cacheMinite;
       return  snsapi.setUserLogin(myid);
     }).then(response=>{
       this.comment = this.$store.getters.getCommentCnt;
       this.infocount = this.$store.getters.getInfoCnt;
       //コメント数
       if(response.Message !=""){
       navigator.notification.alert( response.Message,function () { }, "");
       }
       //
       if(response.Point > 0){
       navigator.notification.alert( "ログインボーナスが"+response.Point+"コイン付与されました。",function () { }, "");

       }
       //this.infocount = response.SupportNumber;
       //this.comment = response.CommentNumber;
       //alert(JSON.stringfy(response));
     }).catch(e=>{
       console.log(e)
     })
     
    }
  },
  mounted: function() {
    this.createCoord();
    var dt = new Date();
    this.cacheMinite = dt.getMinutes();
    //Ajaxを実行
    var myid = this.$route.query.myid;
    myid = localStorage.getItem(USERID);
    if (myid) {
       if (typeof (API_URL) !== 'undefined'){ 
          this.getData(myid);
       }else{
         setTimeout((function(){
            this.getData(myid);
         }).bind(this),1000);
       }
    }
  }
};
</script>