<template>
<div>
    <myheader title=" プロフ編集"></myheader>
   
    <div id="contentsArea">
      </br>
      <!-- <button class="btn btn-primary btn-lg">写真設定</button> -->
      <img src="img/profile/profile1.png" width="100%" />
      <form>
          <label for="file_photo">
             <img v-on:click="selectedFile" src="img/chat/chat_camera.png" width="50" height="50" alt="写真UP" /><img v-bind:src='result.PhotoUrl' width="100" height="100" alt="写真UP" />
          <!--<input @change="selectedFile" type="file" id="file_photo" style="display:none;">-->
          </label>
      </form>
    </br>
    <!-- <button class="btn btn-primary btn-lg">プロフィール</button> -->
  <img src="img/profile/profile0.png" width="100%" />
    <form method="post" action="">
    <p>掲示板ジャンル</p>
    <select  v-model="edit.Genre"  name="Genre">
            <option v-for="option in bbs_options" v-bind:value="option.value">
                    {{ option.text }}
            </option>
    </select>
    
    <p>容姿</p>
    
    <select name="View"  v-model="edit.Looks">
            <option v-for="option in (edit.Sex == 'male' ? looks_options : looks_w_options)" v-bind:value="option.value">
                    {{ option.text }}
            </option>
    </select>
   
    
    <p>職業</p>
    
    <select name="職業" v-model="edit.Ocupation">
       <option v-for="option in job_options" v-bind:value="option.value">
                    {{ option.text }}
        </option>
　　 </select>
    <!--
    <p>性格</p>
    
    <select name="性格">
    <option>秘密</option>
    <option>やさしい</option>
    <option>クール</option>
    <option>家庭的</option>
    <option>明るい</option>
    </select>
    -->
    <p>血液型</p>
    
    <select name="血液型"v-model="edit.BloodType">
       <option v-for="option in blood_options" v-bind:value="option.value">
                    {{ option.text }}
        </option>
　　 </select>
   
    
    <p>身長</p>
    
    <select name="身長" v-model="edit.Height">
       <option v-for="option in hight_options" v-bind:value="option.value">
                    {{ option.text }}
        </option>
　　 </select>
    
    <p>結婚</p>
    
    <select name="結婚" v-model="edit.Marriage">
       <option v-for="option in mariage_options" v-bind:value="option.value">
                    {{ option.text }}
        </option>
　　 </select>
　　　<p>ひと言コメント</p>
      <input type="text"  placeholder="コメント" v-model="edit.Comment" >
    <br />
    <br />

    <button type="submit" class="btn btn-primary"　@click="formSubmit">プロフを変更する</button>
    </form>
    
    </div>
    
    <br />
    
    <myfooter pattern="normal"><myfooter>
            
</div>
</template>
<style>
#contentsArea p{
color:#FFFFFF;
}
</style>
<script>
import axios from "axios";
import snsapi from "../../vue/api/snsapi";
import eventHub from "../../vue/eventhub/index";
export default {
  data: function(){
            return { 
                edit: {
                RecId:"",
                MemberId:localStorage.getItem(USERID),
                Name:"",
                Sex: "",
                Pref:"",
                Genre: "",
                Height: "",
                Weight   : "",
                BirthYear:"",
                BirthMonth:"",
                BirthDay:"",
                BloodType: "",
                Looks: "",
                Comment:"",
                Ocupation: "",
                Income: "",
                Marriage: ""
                },
                result:{PhotoUrl:"img/icon_m.png"},
                bbs_options: BBS,
                looks_options:LOOK_TYPE,
                looks_w_options:LOOK_TYPE_W,
                blood_options:BLOOD_TYPE,
                hight_options:HIGHT_RANK,
                job_options:JOB_KIND,
                incom_options:INCOM_RANK,
                mariage_options:MARIAGE_TYPE,
                uploadFile:null,
                loading:false,
                error:0,
                cacheMinite:"" 
            }
},
mounted: function() {
   var dt = new Date();
    this.cacheMinite = dt.getMinutes()+","+dt.getSeconds();
    //Ajaxを実行
    
      this.getData(localStorage.getItem(USERID));
    
  },
 methods: {
    formSubmit: function(event) {
      event.preventDefault();
    
      let params = new URLSearchParams();
      params.append("UserId", localStorage.getItem(USERID));
      //params.append("MemberId", localStorage.getItem(USERID));
      for (var key in this.edit){
                 // if( this.edit[key]){
                 //   console.log(key+','+this.edit[key]);
                    params.append(key,  this.edit[key]);            
                 // }
      }
      /*
      var uuid = device.uuid;
      if(uuid){
        
         params.append("UDID", uuid);
      }*/
    var ntoken = localStorage.getItem('saveToken');
    if (ntoken) {
        params.append("Token", ntoken);
    }
     params.append("D" , "1"); 
 　　　//　.post(API_URL + "ApUserUpdate.php", params)
      axios
        .post(API_URL + "ApUserRegist.php", params)
        .then(res => {
          this.sending = false;
          //this.Message = "";
          //console.log(res.status, res.statusText, res.data);
            if (typeof (res.data) !== 'undefined') {
              if (typeof (res.data.Message) !== 'undefined' && res.data.Message != ""){
                  navigator.notification.alert(res.data.Message,function(){},"");
              }else{
                 navigator.notification.alert("プロフィール更新しました",function(){},"");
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
      getData: function(myid) {
      snsapi.getUserInfo(myid).then(response=>{
         this.result.Photo = response.Photo;
          for (var key in this.edit){
                  if( response[key]){
                    this.edit[key] = response[key];
                  }
                }
        return  snsapi.getPhoto(localStorage.getItem(USERID),response.Photo,true);
         
      }).then((response)=>{
         this.result.PhotoUrl = this.getPhotoUrl(response.Url)+'?'+Math.floor( Math.random() * 11 )
      }).catch(error => {
        //alert(JSON.stringify(error))
        navigator.notification.alert("通信エラー",function () { }, "");
      });
    },
     getPhotoUrl(Url){
                if(BASE_SCHEME == "https://" && Url.indexOf( 'http://' ) >=0){
                return Url.replace( 'http://', 'https://' );
                }else{
                  return Url;
                }
            },
     selectedFile:function(e){
          e.preventDefault();
          //let files = e.target.files;
          //this.uploadFile = files[0];
          //this.postFile();
          snsapi.selectPhoto(localStorage.getItem(USERID));
     },
     sendPhoto:function(mess){
        this.getData(localStorage.getItem(USERID));
     },
     postFile:function(){
       snsapi.postPhoto(this.uploadFile,localStorage.getItem(USERID))
       .then( response => {
        this.getData(localStorage.getItem(USERID));
         console.log("ok")
        }
       )
       .catch(reason=> {
        // 
        console.log(reason);
      });
      
    }
 },
 created: function () {
　　　// ※メソッドの登録。実際に呼ばれるのは以下のmethods内
      eventHub.$on('sendPhoto', this.sendPhoto)
    }
  
}
</script>