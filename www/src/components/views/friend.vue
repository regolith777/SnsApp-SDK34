<template>
<div>
<myheader title="会話一覧"></myheader>
    
<div id="contentsArea">

<aside v-for="item in results">
  <a v-bind:href="'#/chat/?q=' + item.MemberId" ><img width="60" height="60" align="left" v-bind:src='getPhotoUrl(item.Photo)'> 
  <span v-if="item.Unread > 0">{{item.Unread}}</span><br>
    <p>{{item.Name}}({{item.Age}})</p>
    {{item.Comment.substr(0,15)+'...'}}
    </a>
  </aside>


<myfooter pattern="normal"><myfooter>

</div>

</template>
<style>
aside span{
background-color: red;
color:white;
}
</style>
<script>
import axios from 'axios'
export default {
 data:function(){
              return{
                error:0,
                loading:true,
                SearchForm:false,
                results:[]
              }
            },
 methods:{
              getPhotoUrl(Url){
                if(BASE_SCHEME == "https://" && Url.indexOf( 'http://' ) >=0){
                return Url.replace( 'http://', 'https://' );
                }else{
                  return Url;
                }
                },
              getData: function () {
                var _this = this;
                _this.loading = true;

                var config = {
                  headers: { 'Access-Control-Allow-Origin': '*' }
                };
                axios.get(API_URL + '/ApMessageList.php' + '?UserId=' + localStorage.getItem(USERID) + '&Page=1&D=1', {
                  headers: { 'Access-Control-Allow-Origin': '*' }
                }).then((response) => {
                  _this.error = 0;
                  _this.loading = false;
                  if(response.data.Message){
                    navigator.notification.alert(response.data.Message,function () { }, "");
                  }else{
                  _this.results = response.data;
                  }
                  //console.log(res.status, res.statusText, res.data)
                  // => 200, "OK", { message: "You just sent the data!" }
                  //alert(_this.result);

                })
                  .catch(error => {
                    //this.sending = false
                    //通信エラー時の再試行。
                    //再試行回数が指定数に達した場合は状態管理用の変数を更新しAjaxを停止
          //alert(JSON.stringify(error));
          navigator.notification.alert("通信エラー",function () { }, "");
				//S	this.results = DUMMY;
/*
                    if (_this.error <= 5) {
                      _this.error++;
                      _this.getData();
                    } else {
                      _this.error = true;
                      _this.loading = false;
                    }
*/
                    throw error
                  });
              }
            },
    mounted: function () {
        // `this` は vm インスタンスを指します
                console.log('foo is: ')
                this.getData();
            }
    
}
</script>