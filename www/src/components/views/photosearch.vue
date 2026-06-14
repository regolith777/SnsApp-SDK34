<template>

<div>

<!--　独自headerここから　-->
<myheader title="写真検索"></myheader>

<!--　独自headerここまで　-->

<div class="row">

  <div v-for="item in results" class="col-xs-3" style="display: inline;">
    <a v-bind:href="'#/chara_profile/?q=' + item.MemberId + '&Pref=' + item.Pref +'&Photo=' + item.Photo" >
    <figure style="display: inline-block;">
      <img class="gridimg" width="80" height="80" align="center" v-bind:src='getPhotoUrl(item.Photo)' style="display: block;">
    <figcaption style="display: inline;">{{item.Pref}}({{ item.Age }}才)</figcaption>
    </figure>
    </a>
  </div>

</div>

<myfooter pattern="photosearch"><myfooter>

</div>
</template>
<style>
.row{
margin:1px;
}
gridimg{
width:80;
height:80;
}
figure figcaption {
  font-weight:bold; 
  font-size: 62.5%;
  background-color: black;
  color: white;
}
</style>

<script>
import axios from 'axios'
export default {
 data:function(){
              return{
                page:1,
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
              handleScroll (event) {  
                var target = document.getElementById("contentsArea");
                var html = window.document.documentElement;
                var body = window.document.body;
                // スクロールの現在位置 + 親（.item-container）の高さ >= スクロール内のコンテンツの高さ
              //if ((event.target.scrollTop + event.target.offsetHeight) >= event.target.scrollHeight) 
              if((window.scrollY+html.clientHeight) >= body.scrollHeight){
                console.log(window.scrollY);
                this.page++;
                this.getData();
              }
              },
              getData: function () {
                var _this = this;
                _this.loading = true;

                var config = {
                  headers: { 'Access-Control-Allow-Origin': '*' }
                };
                axios.get(API_URL + 'ApPhotoList.php' + '?UserId=' + localStorage.getItem(USERID) + '&Page='+this.page+'&D=1', {
                  headers: { 'Access-Control-Allow-Origin': '*' }
                }).then((response) => {
                  _this.error = 0;
                  _this.loading = false;
                
                   if (response.data) {
                      if(response.data.length > 1){
                        _this.results = _this.results.concat(response.data);
                      }
                  }
                

                })
                  .catch(error => {
                    //this.sending = false
                    //通信エラー時の再試行。
                    //再試行回数が指定数に達した場合は状態管理用の変数を更新しAjaxを停止
					          //alert(JSON.stringify(error));
				
                    throw error
                  });
              }
            },
    mounted: function () {
        // `this` は vm インスタンスを指します
                window.addEventListener('scroll', this.handleScroll);
                this.getData();
            },
    beforeDestroy:function(){
          window.removeEventListener('scroll', this.handleScroll);
    }
}
</script>