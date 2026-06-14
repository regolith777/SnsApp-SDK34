<template>
  
<div>

<myheader title="お知らせ"></myheader>
<div id="contentsArea2">
<modalcomment v-if="isComment" @close="isComment = false" :comments="data"></modalcomment>
<div v-for="(item, index) in results" class="notice" v-on:click="showComment(index)">
<img v-bind:src="getPhotoUrl(item.Photo)"  alt="写真" width="60" height="60" align="left">
 <b> {{item.Title}} </b>
<br>
 <spa> {{item.SendDate}} {{item.SendTime}}</spa>
<br clear="left">
</p>

</div>
<div id="noticespace"></div>
</div>
<myfooter pattern="normal"><myfooter>
</div>
</template>
<style>
#noticespace{
  position: relative;
  height: 44px;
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
.notice{
  border:1px solid #000000;
  position:relative;
  color:#FFFFFF;
}
.notice spa{
  position:absolute; bottom:2px;
}
#chat_mess {
 width: 60%;
 height: 38px;
 margin-top: 4px;
 border: 2px rgb(222,194,107) solid;
}
#type1_right button{
width: 50px;
 height: 50px;
  font-weight: bold;
}
.arrow_man_tm{
 margin-left: 5%;
 width:92%;
}
</style>
<script>
import snsapi from "../../vue/api/snsapi";
import modalcomment from './modalcomment.vue'
export default {
 data: function() {
    return {
      data:{},
      messcount:0,
      isComment:false,
      error: 0,
      reloadcnt:10,
      loading: true,
      sending: true,
      results: [],
      PhotoUrl: "img/icon_w.png",
      MyPhotoUrl: "img/icon_w.png",
      MemberId: "",
      Name: "",
      Message: "",
      Photo: "", //取得結果格納用
      timer :null,
      reloadcnt:0
    };
  },
  methods: {
    getPhotoUrl(Url){
                if(BASE_SCHEME == "https://" && Url.indexOf( 'http://' ) >=0){
                return Url.replace( 'http://', 'https://' );
                }else{
                  return Url;
                }
            },
    showComment:function(no){
        this.isComment = true;
        this.data = this.results[no];
        
        //navigator.notification.alert(this.results[no].Comment);
    },
    //チャットの内容を取得
    getData2:function(){
      snsapi.getInfo(localStorage.getItem(USERID))
       .then( response => {
         /*
　　　　　for(let i in response){
           if(response[i].Title==""){
             response[i].Title = "タイトル";
           }     
         } */  
             
         this.results = response;
         if(this.messcount < response.length){
          this.messcount = response.length;   
          setTimeout(function(){
            　//var body = window.document.body;
              var node = document.getElementById("contentsArea2")
          　　var height = node.clientHeight;
          　  window.scrollBy(0,height);//画面下に
          },1000);
         }
        }
       )
    },
    reload:function(){
    if(isPush || --this.reloadcnt <= 0 ){
      isPush = false;
      
      this.reloadcnt = 10;
      this.getData2();
    }
    }
  },
  mounted: function() {
    // `this` は vm インスタンスを指します
    //alert( JSON.stringify(this.$route.query));
    this.MemberId = localStorage.getItem(USERID);//this.$route.query.q;
    //this.getInfo();
    this.getData2();
    //this.getMyData();
    this.timer = setInterval(this.reload.bind(this),1000);
  },
  beforeDestroy:function(){
    clearInterval(this.timer)
    console.log("destroy")
  },
  components: {
    'modalcomment':modalcomment
  },
}

</script>