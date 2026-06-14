<template>
<div>

<myheader title="プロフィール"></myheader>

<div id="blog-info">
<div class="img_block">
  <img v-bind:src='PhotoUrl' width="200" height="200" alt="NO PHOTO"/>
</div>
</br>
<div class='row'>
<a v-on:click="openWaku" class="btn btn-primary btn-sm">メッセージを送る</a>
<a v-on:click="blockMember" class="btn btn-info btn-sm">{{blockmess}}</a>
<a v-on:click="sendReport" class="btn btn-primary btn-sm">通報</a>
</div>
<div v-if="isOpen">

<textarea id="chat_mess" placeholder="メッセージ入力" v-model="Message" ></textarea>
  <span id="type1_left">
  <label for="file_photo">
<img v-on:click="selectedFile" src="img/chat/chat_camera.png" width="50" height="50" alt="写真UP" />
<!--<input @change="selectedFile" type="file" id="file_photo" style="display:none;">-->
   </span> 
</label>
<!--<span id="type1_right"><input type="image" src="img/sosin_icon.png" width="50" height="50" alt="送信"   @click="formSubmit"/></span>-->
<span id="type1_right"><input type="image" src="img/chat/chat_send.png" width="50" height="50" @click="formSubmit"></span>
<!--<button v-on:click="closeWaku">閉じる</button>-->
</div>
  <table width="80%" border="1">
     <tr v-for="(val, key) in response"><td>{{ key }}</td><td>{{ val }}</td> </tr>
    
  </table>
</div>
</br>

<myfooter pattern="normal"><myfooter>
</template>
<style>
    .img_block img{
     display: block;
     margin:auto;
}

#blog-info table {
  margin-top: 3%;
 margin-left: auto;
 margin-right: auto;
 border-style: outset
}
#blog-info table td:nth-child(odd) {
  width:30%;
  background-color:forestgreen;
  color: white;
}
#blog-info table td:nth-child(even){
 background-color: palegreen;
 font-weight:bold;
}

</style>
</template>
<script>
const KeytoName={
 "Name": "名前",
 "UserId":"ID",
 "Sex": "性別",
 "Pref": "都道府県",
 "Genre": "掲示板ジャンル",
 "BloodType": "血液型",
 "Height":"身長",
 "Weight":"体重",
 "Looks":"見た目",
"Comment":"コメント",
"Ocupation":"職業",
"Age":"年齢",
"Marriage":"結婚"
};
    // テンプレートの追加
//addTemplate("#char_profile");
import axios from 'axios'
import snsapi from "../../vue/api/snsapi";
import eventHub from '../../vue/eventhub/index'
export default {
   data: function() {
    return {
      loading: true,
      response:{},
      PhotoUrl:"",
      Pref:"",Block:0,
      MemberId: "", Name: "",
      Point: "", Photo: "",  //取得結果格納用
      Message:"",
      isOpen:false,
      blockmess:""
    };
  },
  methods: {
    formSubmit:function(e){
      //alert("sendmess="+this.Message);

      event.preventDefault();
      //alert(this.Message);
      let params = new URLSearchParams();
      params.append("UserId", localStorage.getItem(USERID));
      params.append("MemberId", this.MemberId);
      params.append("Message", this.Message);
      params.append("D", "1");
      //params.append('text', 'テストだよー');

      axios
        .post(API_URL + "ApMessage.php", params)
        .then(res => {
          this.sending = false;
          this.Message = "";
          console.log(res.status, res.statusText, res.data);
          if (res.data.Status == true) {
            navigator.notification.alert("メッセージを送信しました",function () { }, "");
          } else {
             if(res.data.Message){
              navigator.notification.alert(res.data.Message,function(){},"注意");
             }
            //navigator.notification.alert("コインがたりません！",function () { }, "");
          }
          // => 200, "OK", { message: "You just sent the data!" }
          //localStorage.setItem(USERID,res.data.MemberId);
          //this.close();
        })
        .catch(error => {
          this.sending = false;
          //alert(JSON.stringify(error));
          throw error;
        });
    },
     openWaku:function(e){
      this.isOpen=true;
    },
    closeWaku:function(e){
      thias.isOpen=false;
    },
     //通報
    sendReport:function(e){
        this.$router.push('/report')
    },
    //写真選択
    selectedFile:function(e){
          e.preventDefault();
          
         // let files = e.target.files;
         // this.uploadFile = files[0];
         // this.postFile();
        snsapi.selectPhoto(localStorage.getItem(USERID),this.MemberId);
     },
    blockMember:function(e){
      event.preventDefault();
      var nextval = (this.Block + 1)%2;
      snsapi.blockUser(localStorage.getItem(USERID),this.MemberId,nextval).then(response=>{
        alert( this.Block == 1 ? "ブロック解除しました":"ブロックしました");
        this.Block = nextval;
        this.blockmess = this.Block == 1 ? 'ブロック解除':'ブロックする';
      });
    },
//表示用の配列を作成
    makeDispArray:function(result){
    for( var key in KeytoName){
      if(key != 'Weight'){
      if(key == 'Sex'){
      this.response[KeytoName[key]] = result[key] == 'female'? '女性' :'男性';
      }else if(key == 'Pref' || key == 'ID'){
          if(result[key] != ""){
           this.response[KeytoName[key]] = result[key];
          }
      }else{
      this.response[KeytoName[key]] = result[key];
      }
      }
    }
    },
    getPhotoUrl(Url){
                if(BASE_SCHEME == "https://" && Url.indexOf( 'http://' ) >=0){
                return Url.replace( 'http://', 'https://' );
                }else{
                  return Url;
                }
    },
    getData: function (member) {
     snsapi.getUserInfo(localStorage.getItem(USERID),member).then(response=>{
        this.makeDispArray(response);
        this.response['ID'] = this.MemberId;
        this.Name = response.Name;
        this.Photo = response.Photo;
        return  snsapi.getPhoto(member,response.Photo);
     }).then(response=>{
       this.PhotoUrl= this.getPhotoUrl(response.Url);
     })
     .catch(error => {
          this.sending = false;
          //alert(JSON.stringify(error));
          navigator.notification.alert("通信エラー",function () { }, "");
          throw error;
        });
    }
  },
  mounted: function () {
    // `this` は vm インスタンスを指します
            //alert( JSON.stringify(this.$route.query));
            this.MemberId= this.$route.query.q;
            this.response['都道府県'] = this.$route.query.Pref; 
            
            if(this.$route.query.Photo.indexOf("block")!=-1){
                this.Block = 1;
            }
            this.blockmess = this.Block == 1 ? 'ブロック解除':'ブロックする';
            this.getData(this.MemberId);
        },
  created: function () {
　　　// ※メソッドの登録。実際に呼ばれるのは以下のmethods内
      eventHub.$on('sendPhoto', function(mes){
         navigator.notification.alert("写真を送信しました",function(){},"");
      })
    }
  }
</script>