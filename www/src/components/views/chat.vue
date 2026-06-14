<template>
<div>
<chat-header title="チャット" @right-click="getChildData"></chat-header>

<div id="contentsArea2">

<div v-for="item in results">
<div class="question_Box">
<div v-bind:class="[item.SendId == MemberId  ? 'question_image' : 'answer_image']">

<a v-if="item.SendId == MemberId" v-bind:href="'#/chara_profile/?q=' + MemberId + '&Pref=' + Pref +'&Photo=00'" >
  <img v-bind:src="PhotoUrl" alt="解答者の写真" width="60" height="60" />
</a>
<img v-else v-bind:src="MyPhotoUrl" alt="解答者の写真" width="60" height="60" />
</div>

<div v-bind:class="[item.SendId == MemberId ? 'arrow_man' :'arrow_woman' ]">
<pre>{{item.Comment}}</pre>
<div v-if="item.Photo !=''">
  <a v-if="item.DeleteFlag =='0' && item.Status =='0'" v-on:click="openPhoto(item.RecId)"> 
    <img  align="center" v-bind:src="getPhotoUrl(item.Photo)" width="160" height="160"/>
    </a>
  <img v-else align="center" v-bind:src="getPhotoUrl(item.Photo)" width="160" height="160"/>
</div>

</div>
</div>
<div class = "arrow_man_tm">
<p v-bind:class="[item.SendId == MemberId ? 'text-left' :'text-right' ]">{{item.SendDate}} {{item.SendTime}}</p>

</div>
</div>


<br />
<br />
<br />
<br />
<br />

<div id="sendArea">
<div id="type1_center">
 <form  >

      
          　<textarea id="chat_mess" placeholder="チャット入力" v-model="Message" ></textarea> 
      

<span id="type1_left">
  <label for="file_photo">
<img v-on:click="selectedFile" src="img/chat/chat_camera.png" width="50" height="50" alt="写真UP" />
<!--<input @change="selectedFile" type="file" id="file_photo" style="display:none;">-->
   </span> 
</label>
<!--<span id="type1_right"><input type="image" src="img/sosin_icon.png" width="50" height="50" alt="送信"   @click="formSubmit"/></span>-->
<span id="type1_right"><input type="image" src="img/chat/chat_send.png" width="50" height="50" @click="chatformSubmit"></span>
 </form>

</div>
</div>

<myfooter pattern="normal"><myfooter>
</div>

</template>
<style>
.arrow_man pre,
.arrow_woman pre{
    overflow: auto;
    white-space: pre-wrap;
    word-wrap: break-word;

}
#contentsArea2 {
   position: absolute;  
    top: 44px;  
    left: 0; 
    width:100%;
    min-height:90%;
 background-repeat: repeat-y;
 background-image: url('img/chat/chat_bg.png');
 background-size:cover;
}
.text-left,.text-right{
  color:white;
  font-size: smaller;
}
#chat_mess {
 width: 60%;
 height: 38px;
 margin-top: 4px;
 border: 2px inset rgb(112,68,152); 
}
/* pre{
  padding:0px;
} */
#type1_right button{
width: 50px;
 height: 50px;
  font-weight: bold;
}
.arrow_man_tm{
 margin-left: 5%;
 width:92%;
}
.arrow_woman_tm{
margin-top: -4px;
}
.arrow_man  pre{
  padding: 0px;
}
.arrow_woman  pre{
  padding: 0px;
}
</style>
<script>
import axios from "axios";
import snsapi from "../../vue/api/snsapi";
import eventHub from '../../vue/eventhub/index'
//import slideMenu from './slidemenu.vue'
import chatheader from './chatheader.vue'

export default {
  data: function() {
    return {
      messcount:0,
      error: 0,
      loading: true,
      sending: true,
      results: [],
      result: {},
      PhotoUrl: "img/icon_w.png",
      MyPhotoUrl: "img/icon_m.png",
      Pref:"",
      MemberId: "",
      Name: "",
      Message: "",
      Photo: "", //取得結果格納用
      timer :null,
      reloadcnt:0,
      cacheMinite:""
    };
  },
  methods: {
    getChildData: function(){
      function onConfirm(idx){
        if(idx == 1)
      　snsapi.blockUser(localStorage.getItem(USERID),this.MemberId,"1").then(response=>{
          navigator.notification.alert("ブロックしました",function(){},"");
      　});
      }
      navigator.notification.confirm(
            '選択してください', // message
            onConfirm.bind(this),            // callback to invoke with index of button pressed
            'ブロックしますか？',           // title
            ['ブロックする', 'キャンセル']     // buttonLabels
        );
      //alert("rclick")
    },
    openPhoto:function(id){
      snsapi.openPhoto(localStorage.getItem(USERID),id).then(response=>{
       this.getData2();
      }).catch(err=>{
          //navigator.notification.alert(err,function(){},"注意");
      });
    },
  
    getMyData: function() {
    snsapi.getUserInfo(localStorage.getItem(USERID)).then(response=>{
      
        this.Name = response.Name;
        this.Photo = response.Photo;
        this.Pref = response.Pref;
        return  snsapi.getPhoto(localStorage.getItem(USERID),response.Photo,true);
     }).then(response=>{
      　this.MyPhotoUrl = this.getPhotoUrl(response.Url) + "?" + this.cacheMinite;
     }).catch(error => {
     });   
    },
    getPhotoUrl(Url){
                if(BASE_SCHEME == "https://" && Url.indexOf( 'http://' ) >=0){
                return Url.replace( 'http://', 'https://' );
                }else{
                  return Url;
                }
    },
    getInfo: function() {
       snsapi.getUserInfo(localStorage.getItem(USERID),this.MemberId).then(response=>{
        this.Name = response.Name;
        this.Photo = response.Photo;
        return  snsapi.getPhoto(this.MemberId,response.Photo);
     }).then(response=>{
       this.PhotoUrl= response.Url +"?"+this.cacheMinite;
     })
     
    },
    chatformSubmit: function(event) {
      event.preventDefault();
     if(this.Message ==""){
        return;
      }
      
      let params = new URLSearchParams();
      params.append("UserId", localStorage.getItem(USERID));
      params.append("MemberId", this.MemberId);
      params.append("Message", this.Message);
      params.append("D", "1");
      //params.append('text', 'テストだよー');
      //console.log(API_URL);
      
      axios
        .post(API_URL + "ApMessage.php", params)
        .then(res => {
          this.sending = false;
          this.Message = "";
          console.log(res.status, res.statusText, res.data);
          if (res.data.Status == true) {
            this.getData2();
          } else {
             if(res.data.Message){
              navigator.notification.alert(res.data.Message,function(){},"注意");
             }
          }
          // => 200, "OK", { message: "You just sent the data!" }
          //localStorage.setItem(USERID,res.data.MemberId);
          //this.close();
        })
        .catch(error => {
          this.sending = false;
          //alert(JSON.stringify(error));
          navigator.notification.alert("通信エラー",function () { }, "");
          throw error;
        });
    },

   //チャットの内容を取得
    getData2:function(){
      snsapi.getMess(localStorage.getItem(USERID),this.MemberId)
       .then( response => {
         /*
         for(let i in response) {
          response[i].Comment = response[i].Comment.replace(/\r?\n/g, "<br>");
        }*/
         this.results = response;
          if(this.messcount < response.length){
          this.messcount = response.length;
          setTimeout(function(){
            var node = document.getElementById("contentsArea2")
            window.scrollBy(0,node.clientHeight);//画面下に
          },1000);
          }
        }
       )
    },
    //写真選択
    selectedFile:function(e){
          e.preventDefault();
          
         // let files = e.target.files;
         // this.uploadFile = files[0];
         // this.postFile();
        snsapi.selectPhoto(localStorage.getItem(USERID),this.MemberId);
     },
     sendPhoto:function(mess){
       //alert(mess);
       // this.getData(localStorage.getItem(USERID));
     },
     postFile:function(){
       snsapi.postPhoto(this.uploadFile,localStorage.getItem(USERID),this.MemberId)
       .then( response => {
         console.log("ok")
        }
       )
       .catch(reason=> {
        // 
        console.log(reason);
      });
     },
     reload:function(){
    if(isPush || --this.reloadcnt <= 0 ){
      isPush = false;
      
      this.reloadcnt = 10;
      this.getData2();
    }
  }, 
  onClick (opt) {
      console.log('Clicked', opt)
    }
  },
  mounted: function() {
    // `this` は vm インスタンスを指します
    //alert( JSON.stringify(this.$route.query));
     var dt = new Date();
    this.cacheMinite = dt.getMinutes()+","+dt.getSeconds();
    this.MemberId = this.$route.query.q;
    this.getInfo();
    this.getData2();
    this.getMyData();
    this.timer = setInterval(this.reload.bind(this),1000);
  },
  
  created: function () {
　　　// ※メソッドの登録。実際に呼ばれるのは以下のmethods内
      eventHub.$on('sendPhoto', this.sendPhoto)
      this.reloadcnt = 10;
    },
  beforeDestroy:function(){
    clearInterval(this.timer)
    console.log("destroy")
  },
  components: {
/*    'zap-slideout': slideMenu,*/
    'chat-header':chatheader
  },
};
</script>